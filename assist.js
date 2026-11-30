/* The Quarter Close — Course guide: step help, glossary, prompt builder for the participant's own AI, progress tools */
(function () {
  const QC = window.QC; if (!QC) return;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  const KIND_HELP = {
    story: ["Read the situation", "Read what happens to Noura in this module. Ask yourself whether the same thing happens in your team, then press Continue."],
    concept: ["Understand the idea", "Read the explanation and watch the animated diagram. Where a diagram has buttons underneath, try each view. If a word is new, look it up in the Glossary tab."],
    group: ["Work as a team", "Do this together in your breakout group. Fill in the card, then one person presents the result to the class. Nothing you type is saved, so copy what you want to keep."],
    demo: ["Watch how it is done", "Run the cells one at a time and read the explanation that comes with each one. You do not need to write any code. Where a decision is asked of you, choose and read the feedback before continuing."],
    check: ["Check your understanding", "Answer every question, then press Check answers. Each answer comes with an explanation: read it, change your answer and check again. Your best score counts."],
    lab: ["Practise", "This is a hands-on exercise. Work through it at your pace; feedback is automatic. You can leave and come back: your work is kept."],
    harness: ["Use your own AI assistant", "Copy a prompt, paste it into your organisation's AI assistant and replace the parts in [brackets] with an example from your work. Compare its answer with what you have just learned."],
    reflect: ["Connect it to your work", "Write two or three sentences about your own work and press Save reflection. It is saved in this browser; you may be asked to share it in class."]
  };
  const LAB_HINT = {
    lineage: "Follow the life of a number in order: someone records it, it is moved, stored untouched, cleaned and converted, a business rule defines it, and finally it appears in a report.",
    pipeline: "Raw data always lands before it is cleaned. Business definitions come after the data is clean. The people, reports and agents that use the data come last.",
    dq: "Go row by row. Is something missing? Is a value impossible or badly formatted? Is a row repeated? Is the same thing written two different ways? Is it out of date? Is it simply wrong? Some rows are clean.",
    governance: "Classify each column by the damage it would cause if it leaked: Public, Internal, Confidential, Restricted. Then give each role the minimum it needs to do its job. Personal data usually needs masking. An AI agent should never see more than a person doing the same task.",
    productcanvas: "A good data product answers: who owns it, what one row means, how fresh it is, what quality is guaranteed and who can access it. Be specific; the grey examples in each box show the level of detail expected.",
    ontology: "Read each pair as a sentence, for example \"A Fund ___ an Investment\", and choose the verb that makes it true. For the metric definition, state the scope, the date and the currency explicitly.",
    sql: "Start with SELECT columns FROM table. Filter rows with WHERE, group with GROUP BY and sort with ORDER BY. Text values go in single quotes, like '2026-Q3'. When you use SUM or COUNT next to other columns, those columns must also appear in GROUP BY.",
    ml: "Move the sensitivity control and watch which months are flagged. A pattern that repeats every year is seasonality, not an anomaly. The width of the forecast band shows how uncertain the model is.",
    prompt: "Ask the question first without data, then with the data. Add the prompt patterns one at a time and notice how the answer becomes precise and checkable. Paste the answers from your AI assistant into the boxes to compare them.",
    agent: "Move forward one event at a time. At each step ask: is the agent thinking, using a tool, or reading a result? And who set the rules it must follow? That is the harness.",
    skill: "If you are stuck, start from the draft. A good skill says when to use it, what it needs, numbered steps, an exact output format and guardrails. Then copy the test and run it in your AI assistant.",
    multiagent: "Give each agent only the access it needs. No agent should send anything to the CFO on its own: add a human checkpoint before sending, and consider a checker agent that reviews the draft."
  };
  const GLOSS = [
    ["Data value chain", 1, "The stages a number goes through before it reaches a report: capture, move, store, refine, define and use."],
    ["Data lineage", 1, "The traceable path of a figure from its source system, through every transformation, to the report where you see it."],
    ["Source system", 1, "The system where data is first recorded, such as an ERP, a custodian or a trading platform."],
    ["Reconciliation bridge", 1, "A waterfall that explains the difference between two figures cause by cause (scope, timing, cut-off, FX) until nothing is unexplained."],
    ["Grain", 2, "What exactly one row in a table represents, for example one holding per quarter. Mixing grains is a common cause of wrong totals."],
    ["Fact table", 2, "A table of measurable events or values (amounts, quantities, valuations)."],
    ["Dimension", 2, "A table that describes the facts: who, what, where, when (company, sector, date, currency)."],
    ["Star schema", 2, "A fact table in the centre linked to dimension tables around it. It is how most reporting data is organised."],
    ["Primary key", 2, "The column, or set of columns, that uniquely identifies each row."],
    ["Data quality dimensions", 2, "Six ways to judge data: completeness, validity, uniqueness, consistency, timeliness and accuracy."],
    ["Ingestion", 3, "Bringing data from source systems into the data platform, on a schedule (batch) or continuously (streaming)."],
    ["Snowpark", 3, "Snowflake's way to run Python (or Java/Scala) data transformations inside Snowflake. The code is translated to SQL and runs next to the data, so nothing is downloaded."],
    ["Bronze / silver / gold", 3, "The three refinement layers of a data platform: raw data as landed, cleaned and standardised data, and business-ready tables."],
    ["Quarantine table", 3, "A table where a pipeline puts rows that failed a quality test, so they can be fixed without blocking the good rows."],
    ["Batch vs streaming", 3, "Batch moves data in chunks at set times (for example nightly). Streaming moves each event as it happens."],
    ["Data lake / warehouse / lakehouse", 3, "A lake stores raw files cheaply; a warehouse stores structured tables for analysis; a lakehouse combines both."],
    ["Bronze, silver, gold", 3, "Layers of refinement: raw copy, cleaned and joined data, and business-ready tables published for use."],
    ["NiFi / Kafka / Spark", 3, "Data engineering tools: NiFi moves files and flows, Kafka carries streams of events, Spark processes very large volumes."],
    ["Snowflake / Snowpark", 3, "Snowflake is a cloud data platform; Snowpark lets you run Python and other code directly inside it."],
    ["Access request", 4, "A recorded request for data stating what, why, which columns and rows, and for how long. Reviewed by the data steward and, for confidential data, decided by the data owner."],
    ["Recertification", 4, "A periodic review, usually quarterly, in which the data owner confirms who should still have access. Unneeded access is removed."],
    ["Data governance", 4, "Owners, rules and controls that make data trustworthy and safe to use. Done well, it is what makes self-service possible."],
    ["Data owner / steward", 4, "The owner is accountable for a dataset; the steward looks after its quality and definitions day to day."],
    ["Data catalog", 4, "A searchable inventory of the organisation's data: what exists, what it means, who owns it and where it comes from. OpenMetadata is one example."],
    ["Data classification", 4, "Labelling data by sensitivity (Public, Internal, Confidential, Restricted) so access rules can follow."],
    ["Role-based access (RBAC)", 4, "Access granted to roles rather than to individuals, so each role sees exactly what it needs."],
    ["Masking", 4, "Hiding or scrambling sensitive values (for example emails or account numbers) for users who do not need them."],
    ["Least privilege", 4, "Give every person, system or AI agent the minimum access needed for its task, and nothing more."],
    ["Data contract", 4, "An agreement between the producer and the users of a dataset: structure, meaning, freshness and quality guarantees."],
    ["Data product", 5, "A dataset with a named owner, documented definitions, quality guarantees and controlled access, designed to be reused by other areas."],
    ["Open data architecture", 5, "A platform where each area can reach governed data products directly, instead of asking IT for extracts."],
    ["Data mesh", 5, "An approach where business domains own and publish their data as products, under shared governance rules."],
    ["Breaking change", 5, "A change to a data product that can break its consumers, such as renaming a column, changing a definition or the grain. It needs a new version and notice."],
    ["Data sharing (zero-copy)", 5, "Letting another team query a live data product without sending them a copy, so there is one version and access can be revoked."],
    ["Semantic layer", 6, "The place where business metrics are defined once (for example gross margin), so every report, notebook and agent uses the same definition."],
    ["Business glossary", 6, "Agreed definitions of business terms, each with an owner."],
    ["Ontology", 6, "A map of business concepts and how they relate (a Fund holds an Investment, an Investment is in a Company). It helps people and AI reason about data."],
    ["Knowledge graph", 6, "Data stored as connected entities and relationships, following an ontology."],
    ["Semi-additive metric", 6, "A metric that can be summed across holdings or sectors but not across time, such as AUM or a cash balance: take the closing value."],
    ["Non-additive metric", 6, "A ratio or percentage (returns, IRR, margins) that must be recomputed from its components, never summed or simply averaged."],
    ["SQL", 7, "The standard language for asking questions of data in tables: SELECT, FROM, WHERE, GROUP BY, ORDER BY and JOIN."],
    ["JOIN", 7, "Combines rows from two tables that share a key, for example holdings and their valuations."],
    ["GROUP BY", 7, "Groups rows so you can total or count per group, for example fair value per sector."],
    ["LEFT JOIN", 7, "A join that keeps every row of the first table and fills missing matches with NULL."],
    ["NULL", 7, "An unknown or missing value. It is not zero: SUM and AVG skip it."],
    ["Fan-out", 7, "When a join multiplies rows because the second table has several rows per key, repeating amounts."],
    ["Notebook", 8, "An interactive document mixing code, results and notes, such as Jupyter or Snowflake Notebooks."],
    ["Streamlit", 8, "A tool to turn Python analyses into simple interactive web apps."],
    ["Forecasting", 8, "Using past patterns to estimate future values, with a range that shows the uncertainty."],
    ["Anomaly detection", 8, "Automatically flagging values that depart from the expected pattern."],
    ["Seasonality", 8, "A pattern that repeats at regular intervals, such as a high every December. It is not an anomaly."],
    ["Backtest", 8, "Testing a forecast on past months it has not seen, and comparing it with what actually happened."],
    ["False alarm / missed issue", 8, "The two mistakes an alert can make. Making it more sensitive reduces missed issues but increases false alarms."],
    ["Cortex AI", 9, "Snowflake's built-in AI and machine-learning functions, such as forecasting, anomaly detection and language models."],
    ["Large language model (LLM)", 9, "An AI model trained on large amounts of text that generates answers by predicting the next word."],
    ["Token", 9, "A small piece of text (part of a word) that a language model reads and writes."],
    ["Context window", 9, "How much text a language model can take into account at once: your question, the data and its instructions."],
    ["Hallucination", 9, "A confident but invented answer from an AI model."],
    ["Grounding", 9, "Giving the AI the relevant, governed data and asking it to answer only from it and cite it."],
    ["RAG (retrieval-augmented generation)", 9, "Automatically finding the right documents or data and giving them to the model before it answers."],
    ["Prompt pattern", 9, "A reusable structure for prompts: role, context, task, format, constraints and an example."],
    ["Knowledge cut-off", 9, "The date after which a model has no general knowledge. Anything newer must come from your data."],
    ["AI agent", 10, "An AI system that works in a loop: it plans, uses tools, observes the results and continues until the task is done."],
    ["Harness", 10, "The software around the model that runs the agent's loop and controls its tools, context, permissions, memory and guardrails."],
    ["Tool (in agentic AI)", 10, "An action an agent can call, such as running a SQL query, reading a document or sending a message."],
    ["Guardrails", 10, "Rules and checks that limit what an AI can do or say, such as approval before sending or no access to restricted data."],
    ["API", 10, "Application Programming Interface: the official door a system offers to other software, with a fixed list of requests and answers."],
    ["MCP", 10, "Model Context Protocol: an open standard that lets any AI harness discover and use tools and data from MCP servers, which usually wrap existing APIs."],
    ["Prompt injection", 10, "Hidden instructions inside content an agent reads (a document, an email, a web page) that try to make it do something it should not."],
    ["Autonomy level", 10, "How much an agent may do on its own, from answering only to acting without review. Set per task, by risk and reversibility."],
    ["Skill", 11, "A reusable, written method that an agent loads when relevant: when to use it, inputs, steps, output format and guardrails."],
    ["Progressive disclosure", 11, "The agent first reads only a skill's short description, and loads the full instructions only when the task needs them."],
    ["Agent skill (Snowflake)", 11, "A skill folder with a SKILL.md, kept in a stage or Git repository and added to a Cortex Agent. The agent loads it when a question matches its description."],
    ["User skill (Snowflake Intelligence)", 11, "A personal skill a business user creates from the chat without code. It runs with the user's own role and only its creator sees it. In public preview since August 2026."],
    ["Stage", 11, "A Snowflake storage location for files, such as data files or skill folders."],
    ["Test set (for a skill)", 11, "A small collection of cases with expected outputs, run every time a skill changes to prove the new version is not worse."],
    ["Multi-agent system", 12, "Several specialised agents working together, each with its own role and access."],
    ["Orchestrator", 12, "The agent that splits a task, assigns parts to other agents and assembles the result."],
    ["Maker-checker", 12, "One agent produces and another reviews, mirroring the four-eyes principle in finance."],
    ["Human-in-the-loop", 12, "A person reviews and approves at key points, especially before anything leaves the team."],
    ["Checkpoint", 12, "A point in an agent workflow where a person must review and approve before anything continues."]
  ];

  /* ───── UI ───── */
  document.body.insertAdjacentHTML("beforeend", `
    <button class="guide-fab" id="guideFab" aria-controls="guide" aria-expanded="false">${ICON.spark}<span>Course guide</span></button>
    <div class="guide-nudge" id="guideNudge" hidden><span>Stuck? Get a hint for this exercise.</span><button data-nudge-open>Show hint</button><button data-nudge-x aria-label="Dismiss">×</button></div>
    <aside class="guide" id="guide" aria-label="Course guide" hidden>
      <div class="guide-h"><div><b>Course guide</b><small>Here to help at every step</small></div><button class="guide-x" data-gx aria-label="Close the course guide">×</button></div>
      <div class="guide-tabs" role="tablist">${[["step", "This step"], ["ask", "Ask my AI"], ["gloss", "Glossary"], ["prog", "My progress"]].map(([k, l]) => `<button role="tab" data-gt="${k}">${l}</button>`).join("")}</div>
      <div class="guide-body" data-gb></div>
    </aside>`);
  const fab = $("#guideFab"), panel = $("#guide"), body = $("[data-gb]", panel), nudge = $("#guideNudge");
  let tab = "step";
  function open(t) { if (t) tab = t; panel.hidden = false; fab.setAttribute("aria-expanded", "true"); document.body.classList.add("guide-open"); nudge.hidden = true; draw(); }
  function close() { panel.hidden = true; fab.setAttribute("aria-expanded", "false"); document.body.classList.remove("guide-open"); fab.focus(); }
  fab.onclick = () => panel.hidden ? open() : close();
  $("[data-gx]", panel).onclick = close;
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) close(); });
  $$("[data-gt]", panel).forEach(b => b.onclick = () => { tab = b.dataset.gt; draw(); });

  function where() {
    const r = QC.route();
    if (r.view !== "module") return null;
    const m = QC.MOD[r.mod]; return { m, s: m.steps[r.step], i: r.step };
  }

  function draw() {
    $$("[data-gt]", panel).forEach(b => b.setAttribute("aria-selected", b.dataset.gt === tab));
    if (tab === "step") drawStep();
    else if (tab === "ask") drawAsk();
    else if (tab === "gloss") drawGloss();
    else drawProg();
  }

  function drawStep() {
    const w = where(); const P = QC.state();
    if (!w) {
      const nx = QC.nextStep();
      body.innerHTML = `<p class="g-lead">Welcome${P.alias ? ", " + esc(P.alias.split(" ")[0]) : ""}. You are on the course home page.</p>
        <div class="g-card"><b>Your progress</b><p>${QC.pct()}% of the course completed.</p>${nx ? `<button class="btn btn-primary btn-sm" data-gnext>Continue: Module ${QC.MOD[nx[0]].n}, step ${nx[1] + 1}</button>` : ""}</div>
        <div class="g-card"><b>How to use this guide</b><ul><li><b>This step</b> tells you what to do on each screen and gives hints for the exercises.</li><li><b>Ask my AI</b> turns any doubt into a well-written prompt for your organisation's AI assistant.</li><li><b>Glossary</b> explains every technical term in plain language.</li><li><b>My progress</b> lets you send your progress to the instructor and keep a backup.</li></ul></div>`;
      $("[data-gnext]", body)?.addEventListener("click", () => { QC.go(nx[0], nx[1]); close(); });
      return;
    }
    const { m, s, i } = w; const kh = KIND_HELP[s.kind] || ["", ""];
    const terms = GLOSS.filter(g => g[1] === m.n).slice(0, 6);
    body.innerHTML = `<div class="g-where">Module ${m.n} · step ${i + 1} of ${m.steps.length}</div>
      <h3 class="g-h">${esc(kh[0])}</h3><p>${esc(kh[1])}</p>
      ${s.kind === "lab" && LAB_HINT[s.lab] ? `<div class="g-hint"><b>Hint for this exercise</b><p>${esc(LAB_HINT[s.lab])}</p></div>` : ""}
      ${s.kind === "lab" ? `<p class="g-small">Still stuck? Ask the instructor in the Zoom chat, or use <b>Ask my AI</b> to get an explanation from your own assistant.</p>` : ""}
      <div class="g-card"><b>Key terms in this module</b><dl class="g-dl">${terms.map(t => `<dt>${esc(t[0])}</dt><dd>${esc(t[2])}</dd>`).join("")}</dl><button class="btn btn-ghost btn-sm" data-gall>Open the full glossary</button></div>
      <div class="g-card"><b>What you are working towards</b><ul>${m.objectives.map(o => `<li>${esc(o)}</li>`).join("")}</ul></div>`;
    $("[data-gall]", body).onclick = () => { tab = "gloss"; draw(); };
  }

  let askDraft = "";
  function drawAsk() {
    const w = where();
    const ctxLine = w ? `Module ${w.m.n} "${w.m.title}", step "${w.s.title}"` : "the course overview";
    body.innerHTML = `<p class="g-lead">Turn any doubt into a prompt for your organisation's AI assistant.</p>
      <label class="lbl" for="gq">Your question</label>
      <textarea class="in" id="gq" placeholder="e.g. What is the difference between a data product and a dashboard?">${esc(askDraft)}</textarea>
      <fieldset class="g-opts"><legend class="lbl">I want…</legend>
        ${[["explain", "a simple explanation with a finance example", true], ["apply", "to know how it applies to my own work"], ["quiz", "a question to test my understanding"]].map(([k, l, c]) => `<label><input type="checkbox" data-go2="${k}" ${c ? "checked" : ""}> ${l}</label>`).join("")}
      </fieldset>
      <div class="g-quick"><span class="lbl">Or start from</span>${["Explain this step in simpler words", "Give me a real finance example of this", "What mistakes do people make with this?"].map(q => `<button class="chip-btn" data-gqk>${esc(q)}</button>`).join("")}</div>
      <button class="btn btn-primary btn-sm" data-gbuild style="margin-top:12px">${ICON.copy} Build and copy prompt</button>
      <pre class="g-pre" data-gpre hidden></pre>
      <p class="g-small">Paste the prompt into your organisation's AI assistant. Do not include confidential data that the assistant is not approved for. The course context (${esc(ctxLine)}) is added automatically.</p>`;
    const ta = $("#gq", body); ta.oninput = () => askDraft = ta.value;
    $$("[data-gqk]", body).forEach(b => b.onclick = () => { ta.value = askDraft = b.textContent; ta.focus(); });
    $("[data-gbuild]", body).onclick = () => {
      const q = ta.value.trim(); if (q.length < 4) { QC.toast("Write your question first"); ta.focus(); return; }
      const want = $$("[data-go2]", body).filter(x => x.checked).map(x => x.dataset.go2);
      const text = `I am a finance professional with no technical background, taking a course on data and AI for finance teams (IE University, "The Quarter Close"). We are currently on ${ctxLine}.\n\nMy question: ${q}\n\nPlease answer in plain language, without unexplained jargon, in no more than 200 words.${want.includes("explain") ? "\n- Include one concrete example from a finance team (reporting, FP&A, valuations or treasury)." : ""}${want.includes("apply") ? "\n- Then suggest two ways I could apply this in my daily work." : ""}${want.includes("quiz") ? "\n- Finish with one short multiple-choice question to check my understanding, and give the answer only after I reply." : ""}`;
      const pre = $("[data-gpre]", body); pre.hidden = false; pre.textContent = text; QC.copy(text);
    };
  }

  let gq = "";
  function drawGloss() {
    body.innerHTML = `<label class="lbl" for="gs">Search a term</label><input class="in" id="gs" placeholder="e.g. grain, harness, semantic layer" value="${esc(gq)}" autocomplete="off"><div class="g-gl" data-gl></div>`;
    const inp = $("#gs", body), list = $("[data-gl]", body);
    const fill = () => {
      const f = gq.trim().toLowerCase();
      const items = GLOSS.filter(g => !f || g[0].toLowerCase().includes(f) || g[2].toLowerCase().includes(f));
      list.innerHTML = items.length ? items.map(g => `<div class="g-term"><div><b>${esc(g[0])}</b><button class="g-mod" data-gm="${g[1]}">Module ${g[1]}</button></div><p>${esc(g[2])}</p></div>`).join("") : `<p class="g-small">No term found. Try <b>Ask my AI</b> to get an explanation.</p>`;
    };
    inp.oninput = () => { gq = inp.value; fill(); }; fill(); inp.focus();
    list.onclick = e => { const b = e.target.closest("[data-gm]"); if (b) { const m = QC.MODS[+b.dataset.gm - 1]; QC.go(m.id, 0); close(); } };
  }

  function drawProg() {
    const P = QC.state();
    body.innerHTML = `<div class="g-card"><label class="lbl" for="gname">Your name (for the instructor and your certificate)</label><div style="display:flex;gap:8px"><input class="in" id="gname" value="${esc(P.alias)}" placeholder="First and last name"><button class="btn btn-primary btn-sm" data-gsn>Save</button></div></div>
      <div class="g-card"><b>${QC.pct()}% completed</b><p>Your progress is saved automatically in this browser. Use the same computer and browser to continue, and avoid private or incognito windows.</p></div>
      <div class="g-card"><b>Send your progress to the instructor</b><p>Copies a short code. Paste it in the Zoom chat when the instructor asks for it.</p><button class="btn btn-primary btn-sm" data-gcode>${ICON.copy} Copy my progress code</button><pre class="g-pre" data-gcp hidden></pre></div>
      <div class="g-card"><b>Changing computer?</b><p>Download a backup file here and open it on the other computer with "Restore".</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-ghost btn-sm" data-gdl>Download backup</button><label class="btn btn-ghost btn-sm" style="cursor:pointer">Restore from backup<input type="file" accept=".json,application/json" data-gup hidden></label></div></div>`;
    const saveName = () => { const v = $("#gname", body).value.trim().slice(0, 60); if (!v) { QC.toast("Type your name first"); return false; } QC.setAlias(v); return true; };
    $("[data-gsn]", body).onclick = () => { if (saveName()) QC.toast("Name saved"); };
    $("[data-gcode]", body).onclick = () => { if (!QC.state().alias && !saveName()) return; const c = QC.code(); const pre = $("[data-gcp]", body); pre.hidden = false; pre.textContent = c; QC.copy(c, "Copied. Paste it in the Zoom chat."); };
    $("[data-gdl]", body).onclick = () => {
      const blob = new Blob([JSON.stringify({ course: "the-quarter-close", saved: new Date().toISOString(), progress: QC.state() })], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `quarter-close-progress-${(QC.state().alias || "me").replace(/\W+/g, "-").toLowerCase()}.json`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };
    $("[data-gup]", body).onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try { const j = JSON.parse(await f.text()); if (j.course !== "the-quarter-close" || !j.progress || !j.progress.steps) throw 0; QC.replaceState(j.progress); QC.toast("Progress restored"); drawProg(); }
      catch (x) { QC.toast("This file is not a course backup"); }
    };
  }

  /* ───── Proactive nudge on exercises ───── */
  let nudgeT = null, dismissed = {};
  function onRoute() {
    clearTimeout(nudgeT); nudge.hidden = true;
    const w = where(); if (!panel.hidden) draw();
    if (!w || w.s.kind !== "lab" || QC.labDone(w.m.id, w.i) || dismissed[w.m.id]) return;
    nudgeT = setTimeout(() => { const v = where(); if (v && v.m.id === w.m.id && v.i === w.i && !QC.labDone(v.m.id, v.i) && panel.hidden) nudge.hidden = false; }, 4 * 60e3);
  }
  $("[data-nudge-open]", nudge).onclick = () => open("step");
  $("[data-nudge-x]", nudge).onclick = () => { const w = where(); if (w) dismissed[w.m.id] = true; nudge.hidden = true; };
  window.addEventListener("hashchange", onRoute); onRoute();
})();
