
async function submitForm(form, kind, department, questions) {
  const status = $(".form-status", form);
  const button = $('button[type="submit"]', form);
  const values = Object.fromEntries(new FormData(form).entries());

  const answers = questions.map((question, index) => ({
    question: typeof question === "string" ? question : question.question,
    answer: String(values[`answer-${index}`] || values[question.key] || "").trim()
  }));

  const discord = kind === "activation"
    ? String(values.discord || "").trim()
    : String(answers[0]?.answer || "").trim();

  if (!apiReady) {
    setStatus(status, "error", "إعداد قاعدة البيانات غير مكتمل.");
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

    try {
      const response = await fetch(
        `${config.supabaseUrl.replace(/\/$/, "")}/functions/v1/swift-api`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "apikey": config.supabaseAnonKey
          },
          body: JSON.stringify({
            kind,
            discord_name: discord,
            department: department || "التفعيل",
            answers
          })
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || `Discord error ${response.status}`);
      }

      setStatus(status, "success",
        "تم استلام طلبك وإرساله إلى Discord بنجاح. شكراً لك."
      );

    } catch (discordError) {
      console.error("Discord notification failed:", discordError);

      setStatus(status, "error",
        "تم حفظ طلبك، لكن تعذر إرساله إلى Discord. يرجى إبلاغ الإدارة."
      );
    }

  } catch (error) {
    setStatus(status, "error", error.message);
  } finally {
    button.disabled = false;
  }
}
