create table if not exists public.staff_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('admin', 'leader', 'owner', 'founder')),
  created_at timestamptz not null default now()
);

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('activation', 'application')),
  department text,
  discord_name text,
  answers jsonb not null check (jsonb_typeof(answers) = 'array'),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  reviewed_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.admin_decisions (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid references public.submissions (id) on delete set null,
  decision text not null check (decision in ('approved', 'rejected')),
  actor_id uuid references auth.users (id) on delete set null,
  actor_email text not null default coalesce(auth.jwt() ->> 'email', 'الإدارة'),
  created_at timestamptz not null default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 120),
  body text not null check (char_length(body) between 1 and 3000),
  published boolean not null default false,
  created_by uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.has_staff_role(allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.staff_roles
    where user_id = auth.uid()
      and role = any (allowed_roles)
  );
$$;

revoke all on function public.has_staff_role(text[]) from public;
grant execute on function public.has_staff_role(text[]) to authenticated;

alter table public.staff_roles enable row level security;
alter table public.submissions enable row level security;
alter table public.admin_decisions enable row level security;
alter table public.announcements enable row level security;

create policy "staff can read their own role"
  on public.staff_roles for select
  to authenticated
  using (user_id = auth.uid());

create policy "any visitor can submit an application or activation"
  on public.submissions for insert
  to anon, authenticated
  with check (
    status = 'pending'
    and reviewed_by is null
    and kind in ('activation', 'application')
  );

create policy "staff can read submissions"
  on public.submissions for select
  to authenticated
  using (public.has_staff_role(array['admin', 'leader', 'owner', 'founder']));

create policy "staff can read decision history"
  on public.admin_decisions for select
  to authenticated
  using (public.has_staff_role(array['admin', 'leader', 'owner', 'founder']));

create policy "visitors can read published announcements"
  on public.announcements for select
  to anon, authenticated
  using (published = true);

create policy "owners and founders can read all announcements"
  on public.announcements for select
  to authenticated
  using (public.has_staff_role(array['owner', 'founder']));

create policy "owners and founders can publish announcements"
  on public.announcements for insert
  to authenticated
  with check (
    public.has_staff_role(array['owner', 'founder'])
    and created_by = auth.uid()
  );

create policy "owners and founders can update announcements"
  on public.announcements for update
  to authenticated
  using (public.has_staff_role(array['owner', 'founder']))
  with check (public.has_staff_role(array['owner', 'founder']));

create policy "owners and founders can delete announcements"
  on public.announcements for delete
  to authenticated
  using (public.has_staff_role(array['owner', 'founder']));

create or replace function public.review_submission(p_submission_id uuid, p_decision text)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if auth.uid() is null
    or not public.has_staff_role(array['admin', 'leader', 'owner', 'founder']) then
    raise exception 'Not authorized' using errcode = '42501';
  end if;

  if p_decision not in ('approved', 'rejected') then
    raise exception 'Invalid decision' using errcode = '22023';
  end if;

  update public.submissions
  set status = p_decision,
      reviewed_by = auth.uid()
  where id = p_submission_id;

  if not found then
    raise exception 'Submission not found' using errcode = 'P0002';
  end if;

  insert into public.admin_decisions (submission_id, decision, actor_id)
  values (p_submission_id, p_decision, auth.uid());
end;
$$;

revoke all on function public.review_submission(uuid, text) from public;
grant execute on function public.review_submission(uuid, text) to authenticated;

grant select on public.staff_roles to authenticated;
grant insert, select on public.submissions to anon, authenticated;
grant select on public.admin_decisions to authenticated;
grant select, insert, update, delete on public.announcements to anon, authenticated;
