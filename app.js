(() => {
  "use strict";

  const config = window.RAMH_CONFIG || {};
  const discordInvite = "https://discord.gg/wybF6SSvB";
  const departments = [
    { id: "admin-team", name: "تقديم الإدارة", icon: "🔰", questions: ["ما هو اسمك في الديسكورد وكم عمرك؟", "كم ساعة يمكنك التواجد يومياً داخل السيرفر؟", "ما هي خبراتك السابقة في إدارة سيرفرات الحياة الواقعية؟", "كيف تتصرف لو حدث خلاف بين عضوين أمامك؟"] },
    { id: "oversight", name: "تقديم الرقابة", icon: "🥷", questions: ["ما هو اسمك في الديسكورد وكم عمرك؟", "هل أنت ملم بقوانين الرول والجمس الأسود والأحمر؟", "كيف تتعامل مع لاعب يخالف أثناء التحضير أو يرفض الوقوف؟", "لماذا ترى أنك مناسب للرقابة في دي لايف؟"] },
    { id: "admin", name: "تقديم أدمن", icon: "🛑", questions: ["ما هو اسمك في الديسكورد وكم عمرك؟", "ما الفرق بين المخالفة الإدارية ومخالفة الرول؟", "كيف تتصرف عند تلقي بلاغ يتضمن إثباتاً وتصويراً؟", "كم مدة خبرتك في أوامر الإشراف والمراقبة؟"] },
    { id: "interior", name: "تقديم الداخلية", icon: "👮", questions: ["ما هو اسمك في الديسكورد واسم شخصيتك داخل الرول؟", "ما هو القطاع أو الدور الذي تفضل العمل به في الداخلية؟", "كيف تتصرف في حال وجود بلاغ خطف أو سرقة بنك؟", "هل تلتزم بالواقعية والهدوء أثناء التفاوض؟"] },
    { id: "cia", name: "تقديم CIA", icon: "🕵️", questions: ["ما هو اسمك في الديسكورد واسم شخصيتك السرية؟", "كيف تحافظ على سرية المعلومات والتحقيقات داخل الرول؟", "ما هي طريقتك في جمع الأدلة دون كسر القوانين؟", "لماذا اخترت جهاز CIA تحديداً؟"] },
    { id: "swat", name: "تقديم SWAT", icon: "🪖", questions: ["ما هو اسمك في الديسكورد وكم عمرك؟", "كيف تتصرف عند اقتحام موقع يحتجز فيه رهائن؟", "ما مدى التزامك بأوامر القائد وعدم التسرع في إطلاق النار؟", "هل لديك خبرة في التكتيكات والمداهمات؟"] },
    { id: "justice", name: "تقديم العدل", icon: "⚖️", questions: ["ما هو اسمك في الديسكورد واسم شخصيتك؟", "كيف تضمن الحياد والعدالة في القضايا داخل الرول؟", "ما هي الشروط الأساسية لقبول شكوى أو قضية؟", "ما مدى إلمامك بالأنظمة والقوانين المعمول بها؟"] },
    { id: "media", name: "تقديم الإعلام", icon: "📰", questions: ["ما هو اسمك في الديسكورد وروابط أعمالك السابقة؟", "ما نوع المحتوى الذي ستقدمه لدي لايف (تقارير، تغطيات، تصميم)؟", "كيف تلتزم بالمناطق الآمنة وعدم إعاقة السيناريوهات؟", "ما هو جدول نشرك المتوقع؟"] },
    { id: "falaq", name: "تقديم فلق", icon: "⚫", questions: ["ما هو اسمك في الديسكورد واسم شخصيتك؟", "ما طبيعة دورك المتوقع في قسم فلق؟", "كيف تحافظ على الانضباط والالتزام بالشخصية؟", "ما الذي يميزك عن غيرك في هذا القسم؟"] },
    { id: "support", name: "تقديم الدعم الفني", icon: "🎟️", questions: ["ما هو اسمك في الديسكورد وكم عمرك؟", "ما هي خبرتك في حل مشاكل التذاكر والدعم الفني؟", "كيف تتعامل مع عضو غاضب أو مستعجل داخل التذكرة؟", "كم ساعة يمكنك متابعة التذاكر يومياً؟"] },
    { id: "streamer", name: "تقديم ستريمر", icon: "🎥", questions: ["ما هو اسمك في الديسكورد ورابط قناتك؟", "ما هو متوسط مشاهداتك وتفاعلك في البثوث؟", "هل تلتزم بإخفاء الشاشة عند الحاجة وحماية معلومات السيرفر؟", "لماذا ترغب بالبث من سيرفر دي لايف؟"] },
    { id: "sector", name: "تقديم فتح قطاع", icon: "🏛️", questions: ["ما هو اسم القطاع الذي ترغب في فتحه؟", "ما هي فكرة القطاع ومهامه داخل الحياة الواقعية؟", "كم عدد الأعضاء الجاهزين للانضمام معك في البداية؟", "كيف ستضمن استمرار نشاط القطاع وعدم خموله؟"] },
    { id: "ssf", name: "تقديم SSF", icon: "🥷", questions: ["ما هو اسمك في الديسكورد واسم شخصيتك؟", "ما هي خبرتك في العمليات الخاصة والعمل الجماعي؟", "كيف تتصرف عند تعرض فريقك لكمين؟", "هل أنت مستعد للالتزام التام بالتعليمات؟"] },
    { id: "iaa", name: "تقديم IAA", icon: "🕵️", questions: ["ما هو اسمك في الديسكورد واسم شخصيتك؟", "كيف تفرق بين التحقيق الاستخباراتي والتدخل العشوائي؟", "ما هي طريقتك في توثيق المخالفات والمعلومات؟", "لماذا اخترت قسم IAA؟"] },
    { id: "rdf", name: "تقديم RDF", icon: "♟️", questions: ["ما هو اسمك في الديسكورد واسم شخصيتك؟", "ما هي خبرتك في التخطيط والتنسيق الميداني؟", "كيف تتعامل مع المواقف الطارئة داخل الرول؟", "ما الذي ستضيفه لقسم RDF؟"] }
  ];

  const sessionKey = "ramh_admin_session";
  let selectedDepartment = departments[0];
  let staffRole = null;
  let submissionFilter = "pending";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const apiReady = /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(config.supabaseUrl || "")
    && typeof config.supabaseAnonKey === "string"
    && config.supabaseAnonKey.length > 20
    && !config.supabaseAnonKey.includes("YOUR-");

  function setStatus(element, type, message) {
    element.className = `form-status ${type}`;
    element.textContent = message;
  }

  function clearStatus(element) {
    element.className = "form-status";
    element.textContent = "";
  }

  function showPage(pageName) {
    const target = $(`#page-${pageName}`);
    if (!target) return;
    $$(".page").forEach((page) => page.classList.toggle("active", page === target));
    $$(".nav-link").forEach((link) => link.classList.toggle("active", link.dataset.page === pageName));
    $("#mainNav").classList.remove("open");
    $("#menuToggle").setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (pageName === "news") loadAnnouncements($("#allAnnouncements"));
    if (pageName === "admin") loadSubmissions();
  }

  async function api(path, options = {}, token) {
    if (!apiReady) throw new Error("الاتصال بقاعدة البيانات غير مُعدّ بعد. راجع إعدادات الموقع.");
    const headers = {
      apikey: config.supabaseAnonKey,
      Authorization: `Bearer ${token || config.supabaseAnonKey}`,
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(options.headers || {})
    };
    const response = await fetch(`${config.supabaseUrl.replace(/\/$/, "")}${path}`, { ...options, headers });
    if (!response.ok) {
      let detail = "";
      try {
        const body = await response.json();
        detail = body.message || body.msg || body.error_description || body.error || "";
      } catch {
        detail = response.statusText;
      }
      throw new Error(detail || `تعذر إكمال الطلب (رمز ${response.status}).`);
    }
    if (response.status === 204) return null;
    const text = await response.text();
    return text ? JSON.parse(text) : null;
  }

  function currentSession() {
    try {
      const session = JSON.parse(sessionStorage.getItem(sessionKey) || "null");
      if (!session || !session.access_token || !session.user?.id) return null;
      if (session.expires_at && Date.now() > session.expires_at) {
        sessionStorage.removeItem(sessionKey);
        return null;
      }
      return session;
    } catch {
      sessionStorage.removeItem(sessionKey);
      return null;
    }
  }

  function renderDepartments() {
    const grid = $("#departmentGrid");
    departments.forEach((department, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `department-button${index === 0 ? " active" : ""}`;
      button.textContent = `${department.icon} ${department.name}`;
      button.addEventListener("click", () => selectDepartment(department, button));
      grid.append(button);
    });
    renderQuestions();
  }

  function selectDepartment(department, button) {
    selectedDepartment = department;
    $$(".department-button").forEach((item) => item.classList.toggle("active", item === button));
    $("#departmentName").textContent = department.name;
    $("#departmentIcon").textContent = department.icon;
    renderQuestions();
  }

  function renderQuestions() {
    const container = $("#applicationQuestions");
    container.replaceChildren();
    selectedDepartment.questions.forEach((question, index) => {
      const label = document.createElement("label");
      label.className = "field field-wide";
      const caption = document.createElement("span");
      caption.textContent = `${index + 1} - ${question}`;
      const input = document.createElement("textarea");
      input.name = `answer-${index}`;
      input.required = true;
      input.maxLength = 2000;
      input.rows = 3;
      input.placeholder = "اكتب إجابتك هنا";
      label.append(caption, input);
      container.append(label);
    });
  }

  async function submitForm(form, kind, department, questions) {
    const status = $(".form-status", form);
    const button = $('button[type="submit"]', form);
    const values = Object.fromEntries(new FormData(form).entries());
    const answers = questions.map((question, index) => ({
      question: typeof question === "string" ? question : question.question,
      answer: String(values[`answer-${index}`] || values[question.key] || "").trim()
    }));
    const discord = kind === "activation" ? String(values.discord || "").trim() : "";
    if (!apiReady) {
      setStatus(status, "error", "لم يُفعّل حفظ الطلبات بعد. إعداد قاعدة البيانات مطلوب قبل استقبال طلبات حقيقية.");
      return;
    }
    button.disabled = true;
    clearStatus(status);
    try {
      await api("/rest/v1/submissions", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({
          kind,
          department: department || null,
          discord_name: discord || null,
          answers,
          status: "pending"
        })
      });
      form.reset();
      setStatus(status, "success", "تم استلام طلبك وحفظه في قائمة الإدارة الخاصة. شكرًا لك.");
    } catch (error) {
      setStatus(status, "error", error.message);
    } finally {
      button.disabled = false;
    }
  }

  function announcementCard(item) {
    const card = document.createElement("article");
    card.className = "announcement-card";
    const meta = document.createElement("div");
    meta.className = "announcement-meta";
    const badge = document.createElement("span");
    badge.className = "announcement-badge";
    badge.textContent = "إعلان";
    const date = document.createElement("time");
    date.dateTime = item.created_at;
    date.textContent = item.created_at ? new Date(item.created_at).toLocaleDateString("ar") : "";
    meta.append(badge, date);
    const title = document.createElement("h3");
    title.textContent = item.title;
    const body = document.createElement("p");
    body.textContent = item.body;
    card.append(meta, title, body);
    return card;
  }

  function showEmpty(container, message) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = message;
    container.replaceChildren(empty);
  }

  async function loadAnnouncements(container) {
    if (!apiReady) {
      showEmpty(container, "الإعلانات ستظهر هنا بعد إعداد خدمة الموقع.");
      return;
    }
    try {
      const items = await api("/rest/v1/announcements?select=id,title,body,created_at&published=eq.true&order=created_at.desc&limit=30");
      if (!items.length) {
        showEmpty(container, "لا توجد إعلانات حاليًا. تابعنا لمعرفة آخر المستجدات.");
        return;
      }
      container.replaceChildren(...items.map(announcementCard));
    } catch (error) {
      showEmpty(container, error.message);
    }
  }

  function createAnswerItem(question, answer) {
    const item = document.createElement("div");
    item.className = "answer-item";
    const title = document.createElement("b");
    title.textContent = question;
    const value = document.createElement("span");
    value.textContent = answer;
    item.append(title, value);
    return item;
  }

  async function loadSubmissions() {
    const list = $("#submissionList");
    if (!currentSession()) {
      showEmpty(list, "سجّل الدخول إلى قائمة الإدارة أولاً.");
      return;
    }
    list.replaceChildren();
    try {
      const query = submissionFilter === "activation"
        ? "&kind=eq.activation"
        : submissionFilter === "all"
          ? ""
          : `&status=eq.${encodeURIComponent(submissionFilter)}`;
      const rows = await api(`/rest/v1/submissions?select=id,kind,department,discord_name,answers,status,created_at&order=created_at.desc${query}`, {}, currentSession().access_token);
      if (!rows.length) {
        showEmpty(list, "لا توجد طلبات في هذا التصنيف.");
        return;
      }
      rows.forEach((row) => {
        const card = document.createElement("article");
        card.className = "submission-card";
        const head = document.createElement("div");
        head.className = "submission-head";
        const heading = document.createElement("div");
        const title = document.createElement("h3");
        title.textContent = `${row.kind === "activation" ? "طلب تفعيل" : row.department || "تقديم"}`;
        const details = document.createElement("small");
        const date = row.created_at ? new Date(row.created_at).toLocaleString("ar") : "";
        details.textContent = [row.discord_name, date].filter(Boolean).join(" · ");
        heading.append(title, details);
        const pill = document.createElement("span");
        pill.className = `status-pill ${row.status}`;
        pill.textContent = { pending: "قيد المراجعة", approved: "مقبول", rejected: "مرفوض" }[row.status] || row.status;
        head.append(heading, pill);
        const answers = document.createElement("div");
        answers.className = "submission-answers";
        (Array.isArray(row.answers) ? row.answers : []).forEach((answer) => answers.append(createAnswerItem(answer.question, answer.answer)));
        const actions = document.createElement("div");
        actions.className = "submission-actions";
        if (row.status !== "approved") actions.append(statusButton("approve", "قبول", row.id));
        if (row.status !== "rejected") actions.append(statusButton("reject", "رفض", row.id));
        card.append(head, answers, actions);
        list.append(card);
      });
    } catch (error) {
      showEmpty(list, error.message);
    }
  }

  function statusButton(action, text, id) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `small-button ${action}`;
    button.textContent = text;
    button.addEventListener("click", async () => {
      button.disabled = true;
      try {
        await api("/rest/v1/rpc/review_submission", {
          method: "POST",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify({
            p_submission_id: id,
            p_decision: action === "approve" ? "approved" : "rejected"
          })
        }, currentSession()?.access_token);
        await loadSubmissions();
      } catch (error) {
        button.disabled = false;
        window.alert(error.message);
      }
    });
    return button;
  }

  async function loadDecisionLog() {
    const list = $("#decisionList");
    list.replaceChildren();
    try {
      const rows = await api("/rest/v1/admin_decisions?select=id,decision,actor_email,created_at,submission:submissions(kind,department,discord_name)&order=created_at.desc&limit=100", {}, currentSession()?.access_token);
      if (!rows.length) {
        showEmpty(list, "لا توجد قرارات مسجلة حتى الآن.");
        return;
      }
      rows.forEach((item) => {
        const row = document.createElement("article");
        row.className = "decision-item";
        const info = document.createElement("div");
        const subject = document.createElement("b");
        const submission = item.submission;
        subject.textContent = submission
          ? `${submission.kind === "activation" ? "طلب تفعيل" : submission.department || "تقديم"}${submission.discord_name ? ` · ${submission.discord_name}` : ""}`
          : "طلب محذوف";
        const meta = document.createElement("small");
        meta.textContent = `${item.actor_email || "الإدارة"} · ${new Date(item.created_at).toLocaleString("ar")}`;
        info.append(subject, meta);
        const outcome = document.createElement("span");
        outcome.className = `decision-label ${item.decision}`;
        outcome.textContent = item.decision === "approved" ? "✓ مقبول" : "× مرفوض";
        row.append(info, outcome);
        list.append(row);
      });
    } catch (error) {
      showEmpty(list, error.message);
    }
  }

  async function loadAdminAnnouncements() {
    const list = $("#adminAnnouncementList");
    list.replaceChildren();
    try {
      const rows = await api("/rest/v1/announcements?select=id,title,created_at,published&order=created_at.desc&limit=50", {}, currentSession()?.access_token);
      if (!rows.length) {
        showEmpty(list, "لا توجد إعلانات منشورة حتى الآن.");
        return;
      }
      rows.forEach((item) => {
        const row = document.createElement("div");
        row.className = "admin-announcement-item";
        const info = document.createElement("div");
        const title = document.createElement("b");
        title.textContent = item.title;
        const meta = document.createElement("small");
        meta.textContent = `${item.published ? "منشور" : "مسودة"} · ${new Date(item.created_at).toLocaleDateString("ar")}`;
        info.append(title, meta);
        row.append(info);
        list.append(row);
      });
    } catch (error) {
      showEmpty(list, error.message);
    }
  }

  async function login(pin, roleMode) {
    if (!apiReady) throw new Error("إعداد خدمة الموقع غير مكتمل.");
    const email = roleMode === "publisher" ? config.publisherEmail : config.reviewerEmail;
    if (!email || email.includes("example.com")) throw new Error("يجب إعداد حساب الإدارة في ملف الإعدادات.");
    const response = await fetch(`${config.supabaseUrl.replace(/\/$/, "")}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: config.supabaseAnonKey, "Content-Type": "application/json" },
      body: JSON.stringify({ email, password: pin })
    });
    const session = await response.json();
    if (!response.ok) throw new Error(session.msg || session.message || "الرمز غير صحيح أو لم يتم إعداد حساب الإدارة.");
    session.expires_at = Date.now() + (session.expires_in || 3600) * 1000;
    const roles = await api(`/rest/v1/staff_roles?select=role&user_id=eq.${encodeURIComponent(session.user.id)}`, {}, session.access_token);
    if (!roles.length || !["admin", "leader", "owner", "founder"].includes(roles[0].role)) {
      await fetch(`${config.supabaseUrl.replace(/\/$/, "")}/auth/v1/logout`, {
        method: "POST",
        headers: { apikey: config.supabaseAnonKey, Authorization: `Bearer ${session.access_token}` }
      });
      throw new Error("هذا الحساب غير مخوّل لدخول قائمة الإدارة.");
    }
    if (roleMode === "publisher" && !["owner", "founder"].includes(roles[0].role)) {
      await fetch(`${config.supabaseUrl.replace(/\/$/, "")}/auth/v1/logout`, {
        method: "POST",
        headers: { apikey: config.supabaseAnonKey, Authorization: `Bearer ${session.access_token}` }
      });
      throw new Error("هذا الرمز لا يملك صلاحية الفاوندر أو الأونر.");
    }
    if (roleMode === "staff" && !["admin", "leader", "owner", "founder"].includes(roles[0].role)) {
      throw new Error("هذا الحساب غير مخوّل لمراجعة الطلبات.");
    }
    sessionStorage.setItem(sessionKey, JSON.stringify(session));
    staffRole = roles[0].role;
    $("#announcementTab").hidden = !["owner", "founder"].includes(staffRole);
    $("#admin-announcements").classList.remove("active");
    $$(".admin-tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.adminTab === "submissions"));
    $("#adminDialog").close();
    showPage("admin");
    clearStatus($(".form-status", $("#adminLoginForm")));
  }

  async function logout() {
    const session = currentSession();
    sessionStorage.removeItem(sessionKey);
    staffRole = null;
    if (session && apiReady) {
      try {
        await fetch(`${config.supabaseUrl.replace(/\/$/, "")}/auth/v1/logout`, {
          method: "POST",
          headers: { apikey: config.supabaseAnonKey, Authorization: `Bearer ${session.access_token}` }
        });
      } catch {
        // The local session is cleared even if the network is unavailable.
      }
    }
    showPage("home");
  }

  function init() {
    $("#discordLink").href = discordInvite;
    $$(".footer-discord").forEach((link) => { link.href = discordInvite; });
    renderDepartments();
    loadAnnouncements($("#homeAnnouncements"));

    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-page]");
      if (button) showPage(button.dataset.page);
    });
    $("#menuToggle").addEventListener("click", () => {
      const open = $("#mainNav").classList.toggle("open");
      $("#menuToggle").setAttribute("aria-expanded", String(open));
    });
    $("#openAdmin").addEventListener("click", () => {
      const session = currentSession();
      if (session) {
        showPage("admin");
        return;
      }
      $("#adminDialog").showModal();
      $(".form-status", $("#adminLoginForm")).className = "form-status";
    });
    $("#adminLoginForm").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const status = $(".form-status", form);
      const button = $('button[type="submit"]', form);
      button.disabled = true;
      try {
        const values = new FormData(form);
        await login(values.get("pin"), values.get("roleMode"));
        form.reset();
      } catch (error) {
        setStatus(status, "error", error.message);
      } finally {
        button.disabled = false;
      }
    });
    $("#activationForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const questions = [
        { key: "discord", question: "اسمك أو يوزرك في الديسكورد" },
        { key: "game", question: "اسمك في اللعبة / السوني / روبلوكس" },
        { key: "age", question: "عمرك" },
        { key: "character", question: "اسم شخصيتك داخل الرول" },
        { key: "rdm", question: "ما معنى القتل العشوائي (RDM)؟" },
        { key: "rules", question: "هل قرأت قوانين رمح RP وتوافق على الالتزام بها؟" }
      ];
      submitForm(event.currentTarget, "activation", null, questions);
    });
    $("#applicationForm").addEventListener("submit", (event) => {
      event.preventDefault();
      submitForm(event.currentTarget, "application", selectedDepartment.name, selectedDepartment.questions);
    });
    $$(".filter-button").forEach((button) => button.addEventListener("click", () => {
      submissionFilter = button.dataset.filter;
      $$(".filter-button").forEach((item) => item.classList.toggle("active", item === button));
      loadSubmissions();
    }));
    $("#adminLogout").addEventListener("click", logout);
    $$(".admin-tab").forEach((tab) => tab.addEventListener("click", () => {
      if (tab.dataset.adminTab === "announcements" && !["owner", "founder"].includes(staffRole)) return;
      $$(".admin-tab").forEach((item) => item.classList.toggle("active", item === tab));
      $$(".admin-panel").forEach((panel) => panel.classList.toggle("active", panel.id === `admin-${tab.dataset.adminTab}`));
      if (tab.dataset.adminTab === "announcements") loadAdminAnnouncements();
      if (tab.dataset.adminTab === "decisions") loadDecisionLog();
    }));
    $("#announcementForm").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const status = $(".form-status", form);
      const button = $('button[type="submit"]', form);
      if (!["owner", "founder"].includes(staffRole)) {
        setStatus(status, "error", "نشر الإعلانات متاح للفاوندر والأونر فقط.");
        return;
      }
      const values = Object.fromEntries(new FormData(form).entries());
      button.disabled = true;
      try {
        await api("/rest/v1/announcements", {
          method: "POST",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify({ title: values.title.trim(), body: values.body.trim(), published: true })
        }, currentSession()?.access_token);
        form.reset();
        setStatus(status, "success", "تم نشر الإعلان على الموقع.");
        await loadAdminAnnouncements();
        await loadAnnouncements($("#homeAnnouncements"));
      } catch (error) {
        setStatus(status, "error", error.message);
      } finally {
        button.disabled = false;
      }
    });
    $("#adminDialog").addEventListener("click", (event) => {
      if (event.target === $("#adminDialog")) $("#adminDialog").close();
    });
    if (currentSession()) {
      api(`/rest/v1/staff_roles?select=role&user_id=eq.${encodeURIComponent(currentSession().user.id)}`, {}, currentSession().access_token)
        .then((roles) => {
          staffRole = roles[0]?.role || null;
          $("#announcementTab").hidden = !["owner", "founder"].includes(staffRole);
          if (!staffRole) sessionStorage.removeItem(sessionKey);
        })
        .catch(() => sessionStorage.removeItem(sessionKey));
    }
  }

  init();
})();
