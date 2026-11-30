/* The Quarter Close — app shell: routing, progress, persistence, instructor view */
(function () {
  const C = window.COURSE, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const MODS = C.modules, MOD = Object.fromEntries(MODS.map(m => [m.id, m]));
  const KIND = { story: "Story", concept: "Concept", demo: "Demo", group: "Group exercise", check: "Check", lab: "Hands-on", harness: "Ask your harness", reflect: "Reflect" };
  const TOTAL = MODS.reduce((s, m) => s + m.steps.length, 0);
  const LS = "qc-progress-v1";

  /* ───── State ───── */
  let P = blank();
  function blank() { return { v: 4, steps: {}, quiz: {}, labs: {}, reflect: {}, cur: null, last: 0, alias: "" }; }
  /* Steps inserted per course version. Saved progress is keyed by step position, so older saves are shifted on load. */
  const INSERTS = { 2: { m2: [3], m3: [5], m4: [2] }, 3: { m1: [2], m5: [3], m6: [2], m7: [2], m8: [3], m9: [3], m10: [3, 4], m11: [3], m12: [3] }, 4: { m11: [5, 6, 7] } };
  const COURSE_V = 4;
  function migrateV2(p) {
    if (!p) return p;
    for (let v = (p.v || 1) + 1; v <= COURSE_V; v++) {
      for (const [m, list] of Object.entries(INSERTS[v])) for (const at of list) {
        const mv = o => { const n = {}; for (const k in (o || {})) { const [mm, i] = k.split(":"); n[mm === m && +i >= at ? `${mm}:${+i + 1}` : k] = o[k]; } return n; };
        ["steps", "quiz", "labs", "reflect"].forEach(f => p[f] = mv(p[f]));
        if (p.cur && p.cur.m === m && p.cur.s >= at) p.cur = { m, s: p.cur.s + 1 };
      }
      p.v = v;
    }
    return p;
  }
  try { const raw = localStorage.getItem(LS); if (raw) { P = migrateV2(Object.assign(blank(), JSON.parse(raw))); localStorage.setItem(LS, JSON.stringify(P)); } } catch (e) { }
  const newId = () => crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));
  if (!P.pid) { P.pid = newId(); try { localStorage.setItem(LS, JSON.stringify(P)); } catch (e) { } }
  const env = { db: null, user: null, sample: null, me: null, uid: null, owner: false, cls: {}, saveMode: "local", roster: [], rosterUnsub: null, instructor: false };

  const key = (m, s) => `${m}:${s}`;
  const isDone = (m, s) => !!P.steps[key(m, s)];
  const modPct = m => Math.round(MOD[m].steps.filter((_, i) => isDone(m, i)).length / MOD[m].steps.length * 100);
  const totalPct = (p = P) => Math.round(Object.keys(p.steps || {}).filter(k => p.steps[k]).length / TOTAL * 100);
  function firstOpen() { for (const m of MODS) for (let i = 0; i < m.steps.length; i++) if (!isDone(m.id, i)) return [m.id, i]; return null; }

  let saveT = null, writing = false, pending = false;
  function persist() {
    P.last = Date.now();
    try { localStorage.setItem(LS, JSON.stringify(P)); } catch (e) { }
    clearTimeout(saveT); saveT = setTimeout(flush, 1200);
    syncSoon();
    renderRail();
  }
  async function flush() {
    if (!env.db || !env.uid) return;
    if (writing) { pending = true; return; }
    writing = true;
    try {
      await env.db.doc("progress/" + env.uid).set({ ...P, pct: totalPct(), updatedAt: Date.now() });
      setSave("ok");
    } catch (e) { setSave("local"); if (e && e.code === "invalid_argument") env.db = null; }
    writing = false;
    if (pending) { pending = false; flush(); }
  }
  function setSave(mode) { env.saveMode = mode; const el = $("#saveState"); if (!el) return; el.className = "save-state " + mode; el.innerHTML = `<i></i>${mode === "ok" ? "Progress saved and shared with your instructor" : "Progress saved automatically in this browser"}`; }

  /* ───── Progress sync: name and progress numbers only, never free text ───── */
  const SYNC = { url: "https://vvrejvzxbmgmhvbnwuej.supabase.co", key: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ2cmVqdnp4Ym1nbWh2Ym53dWVqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4ODk5MzEsImV4cCI6MjExMTQ2NTkzMX0.7T1csgjRXOAZ9Oi7qz5Ss40IM9fZJg3mNmT0tt6rrUs" };
  const syncOn = () => /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(SYNC.url) && SYNC.key.length > 20;
  const sHdr = () => Object.assign({ apikey: SYNC.key, "Content-Type": "application/json" }, SYNC.key.startsWith("eyJ") ? { Authorization: "Bearer " + SYNC.key } : {});
  async function rpc(fn, body) {
    const r = await fetch(`${SYNC.url}/rest/v1/rpc/${fn}`, { method: "POST", headers: sHdr(), body: JSON.stringify(body), keepalive: fn === "qc_save" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const t = await r.text(); return t ? JSON.parse(t) : null;
  }
  let syncT = null;
  function syncSoon(ms = 2500) { if (!syncOn()) return; clearTimeout(syncT); syncT = setTimeout(syncNow, ms); }
  async function syncNow() {
    if (!syncOn()) return; clearTimeout(syncT);
    const f = progressFields();
    try { await rpc("qc_save", { p_pid: P.pid, p_name: f.name, p_steps: f.bits, p_cur: f.cur, p_quiz: f.qa === "" ? null : f.qa, p_labs: f.labs, p_pct: totalPct() }); setSave("ok"); }
    catch (e) { setSave("local"); }
  }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && syncT) syncNow(); });

  /* ───── Progress codes (participant → instructor, no server) ───── */
  function progressFields(p = P) {
    const bits = MODS.map(m => m.steps.reduce((b, _, i) => b + (p.steps[key(m.id, i)] ? 2 ** i : 0), 0).toString(36)).join(".");
    const q = Object.values(p.quiz || {}).map(x => x.score).filter(x => x !== undefined);
    const qa = q.length ? Math.round(q.reduce((a, b) => a + b, 0) / q.length) : "";
    const labs = Object.values(p.labs || {}).filter(l => l.done).length;
    const cur = p.cur && MOD[p.cur.m] ? MOD[p.cur.m].n + "-" + (p.cur.s + 1) : "";
    const name = (p.alias || "Participant").replace(/[|\r\n]/g, " ").trim().slice(0, 60) || "Participant";
    return { name, bits, cur, qa, labs, last: p.last || Date.now() };
  }
  function progressCode(p = P) { const f = progressFields(p); return `QC1|${f.name}|${f.bits}|${f.cur}|${f.qa}|${f.labs}|${f.last.toString(36)}`; }
  function decodeOne(name, bits, cur, qa, labs, last) {
    const parts = String(bits).split("."); if (parts.length !== MODS.length) return null;
    const d = { alias: String(name).trim(), steps: {}, quiz: {}, labs: {}, last };
    MODS.forEach((m, mi) => { const b = parseInt(parts[mi], 36) || 0; m.steps.forEach((_, i) => { if (b & (1 << i)) d.steps[key(m.id, i)] = 1; }); });
    if (qa !== "" && qa !== null && qa !== undefined) d.quiz.avg = { score: +qa };
    for (let i = 0; i < Math.min(+labs || 0, 12); i++) d.labs["l" + i] = { done: true };
    const c = String(cur || "").match(/^(\d+)-(\d+)$/); if (c && MODS[+c[1] - 1]) d.cur = { m: MODS[+c[1] - 1].id, s: +c[2] - 1 };
    return d;
  }
  function decodeCodes(text) {
    const re = /QC1\|([^|\r\n]{1,60})\|([0-9a-z.]+)\|(\d*-?\d*)\|(\d*)\|(\d+)\|([0-9a-z]+)/gi, out = {}; let x;
    while ((x = re.exec(text))) {
      const [, name, bits, cur, qa, labs, ts] = x;
      const d = decodeOne(name, bits, cur, qa, labs, parseInt(ts, 36)); if (!d) continue;
      const id = d.alias.toLowerCase();
      if (!out[id] || out[id].last < d.last) out[id] = d;
    }
    return out;
  }
  const ROSTER = "qc-roster-v1", IKEY = "qc-ikey";
  env.live = []; env.liveAt = 0; env.liveErr = "";
  const ikey = () => { try { return localStorage.getItem(IKEY) || ""; } catch (e) { return ""; } };
  async function loadLive() {
    if (!syncOn() || !ikey()) return;
    try {
      const rows = await rpc("qc_roster", { p_key: ikey() }) || [];
      env.live = rows.map(r => ({ id: r.pid, live: true, data: decodeOne(r.name, r.steps, r.cur, r.quiz_avg, r.labs, Date.parse(r.updated_at)) })).filter(r => r.data);
      env.liveAt = Date.now(); env.liveErr = rows.length || env.live.length ? "" : "";
    } catch (e) { env.liveErr = "Could not reach the class database (" + e.message + ")."; }
  }
  function mergedRoster() {
    const byName = {}; const out = env.live.slice();
    env.live.forEach(r => byName[r.data.alias.toLowerCase()] = r.data.last);
    env.roster.forEach(r => { const n = (r.data.alias || "").toLowerCase(); if (!(n in byName) || byName[n] < (r.data.last || 0)) out.push(r); });
    return out;
  }
  function loadRoster() { let r = {}; try { r = JSON.parse(localStorage.getItem(ROSTER) || "{}"); } catch (e) { } env.roster = Object.entries(r).map(([id, data]) => ({ id, data })); return r; }
  function markDone(m, s, extra) { if (!P.steps[key(m, s)]) { P.steps[key(m, s)] = Date.now(); persist(); updateStepper(); toast("Step complete"); } else if (extra) persist(); }

  /* ───── Helpers ───── */
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 2200); }
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); toast(msg || "Copied. Paste it into your AI assistant."); }
    catch (e) { const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); toast("Copied"); } catch (x) { toast("Select the text and copy it manually"); } ta.remove(); }
  }
  const ai = {
    available: () => !!env.sample,
    async ask(prompt, onText) {
      if (!env.sample) throw { code: "unavailable" };
      const r = await env.sample(prompt, { cache: false, onText: ({ text }) => onText && onText(text) });
      onText && onText(r.text); return r.text;
    }
  };
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function pauseSmil(root) { if (reduced()) $$("svg", root).forEach(s => s.pauseAnimations && s.pauseAnimations()); }

  /* ───── Theme ───── */
  try { const th = localStorage.getItem("qc-theme"); if (th) document.documentElement.dataset.theme = th; } catch (e) { }
  $("#themeBtn").onclick = () => {
    const cur = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const nx = cur === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = nx; try { localStorage.setItem("qc-theme", nx); } catch (e) { }
  };
  $("#menuToggle").onclick = () => { const r = $("#rail"); const o = r.classList.toggle("open"); $("#menuToggle").setAttribute("aria-expanded", o); };

  /* ───── Rail ───── */
  function renderRail() {
    const route = parseHash();
    const p = totalPct();
    $("#rail").innerHTML = `<div class="rail-prog"><div class="ring" style="--p:${p}" data-label="${p}%" role="img" aria-label="${p} percent of the course complete"></div><div><b>Your progress</b><small>${Object.keys(P.steps).length} of ${TOTAL} steps</small></div></div>
      <button class="mod-link" data-go="home" ${route.view === "home" ? 'aria-current="page"' : ""}><span class="mod-num" aria-hidden="true">⌂</span><span class="mod-t">Course home</span><span></span></button>
      ${C.days.map(d => `<div class="day"><div class="day-h">Day ${d.n}<span>${d.title}</span></div>
        ${MODS.filter(m => m.day === d.n).map(m => { const mp = modPct(m.id); return `<button class="mod-link ${mp === 100 ? "done" : mp > 0 ? "partial" : ""}" data-go="${m.id}" ${route.mod === m.id ? 'aria-current="page"' : ""}><span class="mod-num">${mp === 100 ? "✓" : m.n}</span><span class="mod-t">${esc(m.title)}${env.cls.liveModule === m.id ? '<span class="live-tag">LIVE</span>' : ""}</span><span class="mod-pct">${mp}%</span></button>`; }).join("")}</div>`).join("")}
      ${env.instructor ? `<div class="day"><div class="day-h">Instructor</div><button class="mod-link" data-go="instructor" ${route.view === "instructor" ? 'aria-current="page"' : ""}><span class="mod-num" aria-hidden="true">≡</span><span class="mod-t">Class dashboard</span><span></span></button></div>` : ""}
      <div class="rail-foot"><span class="save-state ${env.saveMode}" id="saveState"><i></i>${env.saveMode === "ok" ? "Progress saved to your course record" : "Progress saved automatically in this browser"}</span><span>All figures in this course are synthetic.</span></div>`;
  }
  $("#rail").addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (!b) return; const g = b.dataset.go; if (g === "home" || g === "instructor") go(g); else { const s = P.cur && P.cur.m === g ? P.cur.s : (MOD[g].steps.findIndex((_, i) => !isDone(g, i)) + 1 || 1) - 1; go(g, Math.max(0, s)); } $("#rail").classList.remove("open"); });

  /* ───── Routing ───── */
  function parseHash() {
    const h = location.hash.replace(/^#/, "");
    if (!h || h === "home") return { view: "home" };
    if (h === "instructor") return { view: "instructor" };
    if (h === "certificate") return { view: "certificate" };
    const m = h.match(/^(m\d+)(?:-(\d+))?$/); if (m && MOD[m[1]]) return { view: "module", mod: m[1], step: Math.min(MOD[m[1]].steps.length - 1, Math.max(0, (+m[2] || 1) - 1)) };
    return { view: "home" };
  }
  function go(view, step) { const h = view === "home" ? "home" : view === "instructor" || view === "certificate" ? view : `${view}-${(step || 0) + 1}`; if (location.hash.replace("#", "") === h) render(); else location.hash = h; }
  window.addEventListener("hashchange", render);

  function render() {
    const r = parseHash(); const main = $("#main");
    if (r.view === "instructor" && !env.instructor) { go("home"); return; }
    if (r.view === "home") renderHome(main);
    else if (r.view === "instructor") renderInstructor(main);
    else if (r.view === "certificate") renderCert(main);
    else { P.cur = { m: r.mod, s: r.step }; persist(); renderModule(main, r.mod, r.step); }
    renderRail(); main.focus({ preventScroll: true }); window.scrollTo({ top: 0 });
  }

  /* ───── Home ───── */
  function renderHome(main) {
    const fo = firstOpen(); const started = Object.keys(P.steps).length > 0;
    const resume = P.cur && MOD[P.cur.m] ? [P.cur.m, P.cur.s] : fo;
    main.innerHTML = `<div class="col-wide">
      <section class="hero"><canvas id="heroCanvas" aria-hidden="true"></canvas>
        <div class="kicker">IE University · Programme for the Finance team · 29 Nov – 1 Dec 2026 · 3 days · 12 hours</div>
        <h1>The Quarter Close</h1>
        <p class="lead">An applied course in data and AI engineering for Finance. Follow Noura, a senior analyst, from three conflicting AUM figures to a governed team of AI agents preparing the CFO's pack, and do every step yourself.</p>
        <div class="hero-cta">${resume ? `<button class="btn btn-light" data-resume>${started ? `Resume: Module ${MOD[resume[0]].n}, step ${resume[1] + 1}` : "Start the course"} →</button>` : `<button class="btn btn-light" data-cert>View your certificate →</button>`}
        <button class="btn btn-onband" data-how>How this course works</button></div>
      </section>
      ${!env.me?.name ? `<div class="card" style="margin-top:22px;max-width:620px;border:2px solid var(--sea)"><label class="lbl" for="alias">${P.alias ? "Your name" : "Welcome! First, type your name"} <span style="font-weight:500;color:var(--ink-3)">(for your instructor and your certificate)</span></label><div style="display:flex;gap:8px"><input class="in" id="alias" value="${esc(P.alias)}" placeholder="First and last name"><button class="btn btn-primary btn-sm" data-alias>Save</button></div></div>` : ""}
      <div class="section-h"><h2>The story in three days</h2><small>each day builds on the one before</small></div>
      <div class="story-strip">${C.days.map(d => `<div><b>Day ${d.n} · ${d.theme}</b><p>${esc(d.blurb)}</p></div>`).join("")}</div>
      <div class="days">${C.days.map(d => { const ms = MODS.filter(m => m.day === d.n); const dp = Math.round(ms.reduce((s, m) => s + modPct(m.id), 0) / ms.length); return `<article class="day-card"><span class="dn">Day ${d.n} · 4 hours</span><h3>${d.title}</h3><ol>${ms.map(m => `<li><button data-mod="${m.id}">${m.n}. ${esc(m.title)}</button> <span style="font-size:12px;color:var(--ink-3)">${modPct(m.id)}%</span></li>`).join("")}</ol><div class="day-bar" role="img" aria-label="Day ${d.n} ${dp}% complete"><i style="width:${dp}%"></i></div></article>`; }).join("")}</div>
      <div class="section-h" id="how"><h2>What you will be able to do</h2></div>
      <ul class="outcomes">${C.outcomes.map((o, i) => `<li><span>${String(i + 1).padStart(2, "0")}</span>${esc(o)}</li>`).join("")}</ul>
      <div class="section-h"><h2>How this course works</h2></div>
      <div class="kv">
        <div><b>Self-paced, step by step</b><span>Each module has six kinds of step: story, concept, check, hands-on, ask your harness, reflect. Some modules add a guided demo of how engineers work.</span></div>
        <div><b>You always resume</b><span>Your progress is saved. Come back any time and you continue exactly where you stopped.</span></div>
        <div><b>Real practice in the page</b><span>A live SQL engine and simulators run inside the course, with automatic feedback on every exercise.</span></div>
        <div><b>Use your own AI assistant</b><span>"Ask your harness" cards give you prompts to run in your organisation's internal AI tool.</span></div>
        ${syncOn() ? `<div><b>What your instructor sees</b><span>Only your name and your progress (steps completed, quiz scores, labs done). Your answers, queries, prompts and reflections never leave this browser.</span></div>` : ""}
        <div><b>A guide at your side</b><span>Open the Course guide (bottom right) for hints on each exercise, a glossary and help writing questions for your AI assistant.</span></div>
      </div>
    </div>`;
    main.querySelector("[data-resume]")?.addEventListener("click", () => go(resume[0], resume[1]));
    main.querySelector("[data-cert]")?.addEventListener("click", () => go("certificate"));
    main.querySelector("[data-how]").onclick = () => $("#how").scrollIntoView({ behavior: "smooth" });
    main.querySelector("[data-alias]")?.addEventListener("click", () => { P.alias = $("#alias").value.trim().slice(0, 60); persist(); toast("Saved"); });
    $$("[data-mod]", main).forEach(b => b.onclick = () => go(b.dataset.mod, 0));
    heroCanvas();
  }
  function heroCanvas() {
    const cv = $("#heroCanvas"); if (!cv) return; const ctx = cv.getContext("2d"); let W, H, dpr = window.devicePixelRatio || 1;
    const N = 46, pts = Array.from({ length: N }, (_, i) => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - .5) * .0006, vy: (Math.random() - .5) * .0006 }));
    const pulses = [];
    function size() { const r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); window.addEventListener("resize", size);
    let f = 0;
    function frame() {
      if (!document.body.contains(cv)) return;
      ctx.clearRect(0, 0, W, H);
      pts.forEach(p => { if (!reduced()) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > 1) p.vx *= -1; if (p.y < 0 || p.y > 1) p.vy *= -1; } });
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const a = pts[i], b = pts[j]; const dx = (a.x - b.x) * W, dy = (a.y - b.y) * H, d = Math.hypot(dx, dy); if (d < 140) { ctx.strokeStyle = `rgba(71,191,255,${(1 - d / 140) * .35})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x * W, a.y * H); ctx.lineTo(b.x * W, b.y * H); ctx.stroke(); if (!reduced() && Math.random() < .0009) pulses.push({ a, b, t: 0 }); } }
      pts.forEach(p => { ctx.fillStyle = "rgba(189,232,255,.8)"; ctx.beginPath(); ctx.arc(p.x * W, p.y * H, 2, 0, 7); ctx.fill(); });
      for (let k = pulses.length - 1; k >= 0; k--) { const q = pulses[k]; q.t += .02; if (q.t > 1) { pulses.splice(k, 1); continue; } const x = (q.a.x + (q.b.x - q.a.x) * q.t) * W, y = (q.a.y + (q.b.y - q.a.y) * q.t) * H; ctx.fillStyle = "#47BFFF"; ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 7); ctx.fill(); }
      f++; if (!reduced()) requestAnimationFrame(frame);
    }
    frame();
  }

  /* ───── Module ───── */
  let curMod = null, curStep = 0;
  function updateStepper() {
    if (!curMod) return; const m = MOD[curMod];
    $$(".stepper button").forEach((b, i) => { b.classList.toggle("done", isDone(curMod, i)); });
    const nb = $("[data-next]"); if (nb) nb.classList.toggle("btn-primary", true);
  }
  function renderModule(main, mid, si) {
    curMod = mid; curStep = si; const m = MOD[mid], s = m.steps[si]; const day = C.days[m.day - 1];
    const last = si === m.steps.length - 1; const nextMod = MODS[MODS.indexOf(m) + 1];
    main.innerHTML = `<div class="col">
      <div class="mod-head"><div class="crumbs"><span>Day ${m.day} · ${esc(day.title)}</span><span aria-hidden="true">/</span><span>Module ${m.n} of 12</span></div>
        <h1>${esc(m.title)}</h1>
        <div class="mod-meta"><span class="chip">${m.minutes} min</span><span class="chip">${m.steps.length} steps</span>${m.objectives.map(o => `<span class="chip">${esc(o)}</span>`).join("")}</div></div>
      <nav class="stepper" aria-label="Steps in this module">${m.steps.map((x, i) => `<button type="button" data-step="${i}" class="${isDone(mid, i) ? "done" : ""}" ${i === si ? 'aria-current="step"' : ""} title="${esc(x.title)}"><i></i><span>${i + 1} · ${KIND[x.kind]}</span></button>`).join("")}</nav>
      <article class="step" aria-labelledby="stepTitle"><div class="step-type">${KIND[s.kind]}${s.live ? ' · <span class="live-tag">INSTRUCTOR-LED</span>' : ""}</div><h2 id="stepTitle">${esc(s.title)}</h2><div class="prose" data-body></div><div data-extra></div>
        <div class="step-nav"><button class="btn btn-ghost btn-sm" data-prev ${si === 0 && MODS.indexOf(m) === 0 ? "disabled" : ""}>← Back</button><span class="hint" data-hint></span><button class="btn btn-primary" data-next>${last ? (nextMod ? `Next module: ${esc(nextMod.title)} →` : "Finish the course →") : "Continue →"}</button></div>
      </article>
      ${env.instructor ? `<details class="notes"><summary style="cursor:pointer;font-weight:700">Facilitator notes (visible to you only)</summary><ul>${m.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul></details>` : ""}
    </div>`;
    const body = $("[data-body]", main), extra = $("[data-extra]", main), hint = $("[data-hint]", main);
    body.innerHTML = s.html || "";
    if (s.stack) body.insertAdjacentHTML("beforeend", `<div class="stack-note"><b>In your stack</b>${esc(s.stack)}</div>`);
    if (s.diagram && window.DIAGRAMS[s.diagram]) renderDiagram(extra, s.diagram);
    const auto = ["story", "concept", "demo"].includes(s.kind);
    if (s.kind === "check") renderQuiz(extra, mid, si, s);
    if (s.kind === "lab") renderLab(extra, mid, si, s, hint);
    if (s.kind === "demo" || s.kind === "group") renderDemo(extra, mid, si, s);
    if (s.kind === "harness") renderHarness(extra, mid, si, s);
    if (s.kind === "reflect") renderReflect(extra, mid, si, s);
    pauseSmil(main);
    $$("[data-step]", main).forEach(b => b.onclick = () => go(mid, +b.dataset.step));
    $("[data-prev]", main).onclick = () => { if (si > 0) go(mid, si - 1); else { const pm = MODS[MODS.indexOf(m) - 1]; if (pm) go(pm.id, pm.steps.length - 1); } };
    $("[data-next]", main).onclick = () => {
      if (auto) markDone(mid, si);
      if (!last) go(mid, si + 1);
      else if (nextMod) go(nextMod.id, 0);
      else go(firstOpen() ? "home" : "certificate");
    };
  }
  function renderDemo(host, mid, si, s) {
    const div = document.createElement("div"); host.appendChild(div);
    if (!window.LABS[s.demo]) { div.innerHTML = `<div class="empty">This demo is not available.</div>`; return; }
    const ctx = { state: {}, save: () => { }, done: () => markDone(mid, si), isDone: () => isDone(mid, si), ai, toast, copy };
    window.LABS[s.demo](div, ctx);
  }
  function renderDiagram(host, id) {
    const D = window.DIAGRAMS[id]; const modes = D.modes;
    let mode = modes ? (D.def || modes[modes.length - 1][0]) : null;
    if (id === "multiagent") mode = "orchestrator";
    const fig = document.createElement("figure"); fig.className = "diagram"; fig.style.margin = "18px 0 0";
    const draw = () => { fig.innerHTML = D(mode) + `<figcaption><span>Animated diagram${reduced() ? " (motion paused: reduced motion is on)" : ""}</span>${modes ? `<span class="dctl seg" role="group" aria-label="Diagram view">${modes.map(x => `<button type="button" data-dm="${x[0]}" aria-pressed="${x[0] === mode}">${x[1]}</button>`).join("")}</span>` : ""}</figcaption>`; pauseSmil(fig); };
    fig.addEventListener("click", e => { const b = e.target.closest("[data-dm]"); if (b) { mode = b.dataset.dm; draw(); } });
    draw(); host.prepend(fig);
  }
  function renderQuiz(host, mid, si, s) {
    const k = key(mid, si); const saved = P.quiz[k] || { a: {} };
    host.insertAdjacentHTML("beforeend", s.questions.map((q, i) => `<div class="q" data-qi="${i}"><fieldset><legend>${i + 1}. ${esc(q.q)}</legend>${q.options.map((o, j) => `<label class="opt"><input type="radio" name="q-${k}-${i}" value="${j}" ${saved.a[i] === j ? "checked" : ""}><span>${esc(o)}</span></label>`).join("")}</fieldset><div data-qf></div></div>`).join("") + `<div class="step-nav" style="justify-content:flex-end"><button class="btn btn-primary btn-sm" data-submit>Check answers</button></div>`);
    const show = () => {
      let sc = 0; s.questions.forEach((q, i) => { const box = $(`[data-qi="${i}"]`, host); const a = saved.a[i]; $$(".opt", box).forEach((l, j) => { l.classList.toggle("right", a !== undefined && j === q.answer); l.classList.toggle("wrong", a === j && j !== q.answer); }); const ok = a === q.answer; if (ok) sc++; $("[data-qf]", box).innerHTML = a === undefined ? "" : `<div class="fb ${ok ? "ok" : "bad"}">${ok ? ICON.ok : ICON.bad}<span><b>${ok ? "Correct." : "Not quite."}</b> ${esc(q.why)}</span></div>`; });
      return sc;
    };
    $("[data-submit]", host).onclick = () => {
      s.questions.forEach((q, i) => { const c = $(`input[name="q-${k}-${i}"]:checked`, host); if (c) saved.a[i] = +c.value; });
      if (Object.keys(saved.a).length < s.questions.length) { toast("Answer every question first"); return; }
      const sc = show(); saved.score = Math.round(sc / s.questions.length * 100); saved.best = Math.max(saved.best || 0, saved.score); P.quiz[k] = saved;
      markDone(mid, si, true); persist();
    };
    if (P.quiz[k] && P.quiz[k].score !== undefined) show();
  }
  function renderLab(host, mid, si, s, hint) {
    const k = key(mid, si); const L = P.labs[k] || (P.labs[k] = { state: {}, done: false });
    const div = document.createElement("div"); host.appendChild(div);
    hint.textContent = L.done ? "Lab complete" : "Complete the lab, or continue and come back later";
    const ctx = {
      state: L.state, save: st => { L.state = st; ctx.state = st; persist(); },
      done: score => { const first = !L.done; L.done = true; L.score = Math.max(L.score || 0, score || 0); P.steps[k] = P.steps[k] || Date.now(); persist(); updateStepper(); hint.textContent = "Lab complete"; if (first) toast("Lab complete"); },
      isDone: () => !!L.done, ai, toast, copy
    };
    if (!window.LABS[s.lab]) { div.innerHTML = `<div class="empty">This lab is not available.</div>`; return; }
    try { window.LABS[s.lab](div, ctx); } catch (e) { console.error(e); div.innerHTML = `<div class="empty">The lab could not start (${esc(e.message)}). Reload the page; if it persists, tell your instructor.</div>`; }
  }
  function renderHarness(host, mid, si, s) {
    host.insertAdjacentHTML("beforeend", `<div class="callout" style="margin-top:14px">${ICON.info}<div>Open your organisation's internal AI tool (your <b>harness</b>), paste a prompt, and adapt the bracketed parts to your work. Never paste confidential data your harness is not approved for.</div></div>` +
      s.prompts.map((p, i) => `<div class="hp"><div class="hp-h"><b>${esc(p.title)}</b><span style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn btn-ghost btn-sm" data-cp="${i}">${ICON.copy} Copy prompt</button>${ai.available() ? `<button class="btn btn-ghost btn-sm" data-try="${i}">${ICON.spark} Try it here</button>` : ""}</span></div><pre>${esc(p.text)}</pre><p class="why">${esc(p.why)}</p><div class="ai-out" data-ao="${i}" hidden></div></div>`).join("") +
      `<div class="step-nav" style="justify-content:flex-end"><button class="btn btn-ghost btn-sm" data-hd>${isDone(mid, si) ? "✓ Done" : "I've tried at least one prompt"}</button></div>`);
    host.addEventListener("click", async e => {
      const c = e.target.closest("[data-cp]"); if (c) { copy(s.prompts[+c.dataset.cp].text); markDone(mid, si); $("[data-hd]", host).textContent = "✓ Done"; return; }
      const t = e.target.closest("[data-try]"); if (t) { const i = +t.dataset.try; const out = $(`[data-ao="${i}"]`, host); out.hidden = false; out.classList.add("loading"); out.textContent = "Thinking…"; try { await ai.ask(s.prompts[i].text + "\n\n(Note: I am a course participant trying this prompt as a demo. Where the prompt has [brackets], invent a realistic finance example and say so.)", x => { out.classList.remove("loading"); out.textContent = x; }); markDone(mid, si); $("[data-hd]", host).textContent = "✓ Done"; } catch (er) { out.textContent = "Could not run here (" + (er.code || "error") + "). Copy it into your harness instead."; } return; }
      if (e.target.closest("[data-hd]")) { markDone(mid, si); $("[data-hd]", host).textContent = "✓ Done"; }
    });
  }
  function renderReflect(host, mid, si, s) {
    const k = key(mid, si);
    host.insertAdjacentHTML("beforeend", `<p class="story" style="margin-top:14px">${esc(s.prompt)}</p><div class="field"><label class="lbl" for="rf">Your reflection <span style="font-weight:500;color:var(--ink-3)">(saved in this browser; you may be asked to share it in class)</span></label><textarea class="in" id="rf" style="min-height:130px">${esc(P.reflect[k] || "")}</textarea></div><div class="step-nav" style="justify-content:flex-end"><button class="btn btn-primary btn-sm" data-rs>Save reflection</button></div>`);
    const ta = $("#rf", host); let t;
    ta.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { P.reflect[k] = ta.value; persist(); }, 900); });
    $("[data-rs]", host).onclick = () => { P.reflect[k] = ta.value; if (ta.value.trim().length < 8) { toast("Write a sentence or two first"); return; } markDone(mid, si, true); persist(); toast("Reflection saved"); };
  }

  /* ───── Certificate ───── */
  function renderCert(main) {
    const p = totalPct(); const name = env.me?.name || P.alias || "Participant";
    main.innerHTML = `<div class="col"><div class="cert"><div class="ie-mark" style="margin:0 auto;color:var(--heading)" aria-hidden="true">IE</div><p style="margin-top:14px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:var(--ink-3);font-weight:800">IE University · Executive Education</p><h2 style="margin-top:14px">${p === 100 ? "Certificate of completion" : "Almost there"}</h2><p style="font-family:var(--font-ed);font-size:20px;margin-top:12px">${esc(name)}</p><p style="margin-top:10px;color:var(--ink-2)">${p === 100 ? "has completed" : `has completed ${p}% of`} <b>The Quarter Close · Engineering for Finance: From Data to Agents</b><br>12 hours · data awareness, governance, open data architecture, SQL, machine learning, generative AI, harnesses, skills and multi-agent systems.</p>${p < 100 ? `<button class="btn btn-primary" style="margin-top:18px" data-res>Continue the course →</button>` : `<p style="margin-top:16px;font-size:13px;color:var(--ink-3)">${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>`}</div></div>`;
    main.querySelector("[data-res]")?.addEventListener("click", () => { const f = firstOpen(); if (f) go(f[0], f[1]); });
  }

  /* ───── Instructor dashboard ───── */
  let dashSel = "m1";
  async function renderInstructor(main) {
    const ros = mergedRoster();
    const ids = ros.map(r => r.id); const prof = env.user && ids.length ? await env.user.profiles(ids) : {};
    const name = r => (prof[r.id] && prof[r.id].name) || r.data.alias || "Participant";
    const now = Date.now();
    const pcts = ros.map(r => totalPct(r.data));
    const avg = pcts.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) : 0;
    const active = ros.filter(r => now - (r.data.updatedAt || r.data.last || 0) < 15 * 60e3).length;
    const done = pcts.filter(p => p === 100).length;
    const mp = (d, m) => Math.round(MOD[m].steps.filter((_, i) => d.steps && d.steps[key(m, i)]).length / MOD[m].steps.length * 100);
    const quizAvg = d => { const v = Object.values(d.quiz || {}).map(q => q.score).filter(x => x !== undefined); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; };
    const ago = t => { if (!t) return "—"; const m = Math.round((now - t) / 60e3); return m < 1 ? "now" : m < 60 ? m + " min ago" : m < 1440 ? Math.round(m / 60) + " h ago" : Math.round(m / 1440) + " d ago"; };
    const heatBg = p => p === 0 ? "var(--surface-2)" : `color-mix(in srgb, var(--accent) ${20 + p * .8}%, var(--surface))`;
    const heatFg = p => p > 55 ? "var(--accent-ink)" : "var(--ink)";
    const sorted = ros.map((r, i) => ({ r, p: pcts[i] })).sort((a, b) => b.p - a.p);
    main.innerHTML = `<div class="col-wide">
      <div class="crumbs">Instructor · visible only to you</div><h1 style="font-size:36px;font-weight:500;margin-top:6px">Class dashboard</h1>
      ${syncOn() ? (ikey() ? `<div class="card" style="margin-top:16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap"><span class="live-dot" aria-hidden="true"></span><div style="flex:1;min-width:220px"><b>Live progress</b><div style="font-size:13px;color:var(--ink-3)">${env.liveErr ? esc(env.liveErr) : `${env.live.length} participant${env.live.length === 1 ? "" : "s"} synced · updated ${env.liveAt ? new Date(env.liveAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "—"} · refreshes every 20 s`}</div></div><button class="btn btn-ghost btn-sm" data-refresh>Refresh now</button><button class="btn btn-ghost btn-sm" data-forget>Forget key</button></div>` : `<div class="card" style="margin-top:16px"><label class="lbl" for="ikey">Instructor key (only once on this computer)</label><div style="display:flex;gap:8px"><input class="in" id="ikey" type="password" autocomplete="off" placeholder="qc-…"><button class="btn btn-primary btn-sm" data-ikey>Connect</button></div></div>`) : ""}
      ${!env.db ? `<details class="card" style="margin-top:12px" ${syncOn() ? "" : "open"}><summary style="cursor:pointer;font-weight:700">Add progress codes manually</summary><label class="lbl" for="codes" style="margin-top:10px">Paste participants' progress codes. You can paste the whole Zoom chat: codes are detected automatically and the latest code per person is kept.</label><textarea class="in" id="codes" placeholder="QC1|First Last|…"></textarea><div class="step-nav"><button class="btn btn-ghost btn-sm" data-clear>Clear class list</button><span class="hint">Participants copy their code from Course guide › My progress.</span><button class="btn btn-primary btn-sm" data-load>Add to dashboard</button></div></details>` : `
      <div class="card" style="margin-top:16px;display:flex;gap:12px;align-items:end;flex-wrap:wrap">
        <div style="flex:1;min-width:220px"><label class="lbl" for="liveSel">Live module (shown to every participant as a banner)</label><select class="in" id="liveSel"><option value="">No live session</option>${MODS.map(m => `<option value="${m.id}" ${env.cls.liveModule === m.id ? "selected" : ""}>Day ${m.day} · M${m.n} · ${esc(m.title)}</option>`).join("")}</select></div>
        <div style="flex:2;min-width:220px"><label class="lbl" for="liveMsg">Message to the class (optional)</label><input class="in" id="liveMsg" value="${esc(env.cls.message || "")}" placeholder="e.g. Back at 11:10 · breakout rooms for the SQL Lab"></div>
        <button class="btn btn-primary btn-sm" data-live>Publish to class</button></div>`}
      <div class="dash-top"><div class="stat"><b>${ros.length}</b><span>participants with progress</span></div><div class="stat"><b>${avg}%</b><span>average course progress</span></div><div class="stat"><b>${active}</b><span>active in the last 15 min</span></div><div class="stat"><b>${done}</b><span>completed the course</span></div></div>
      ${!ros.length ? `<div class="empty" style="margin-top:18px">${env.db ? "No participant has started yet. As soon as someone completes a step, they appear here live." : (syncOn() && ikey() ? "No participant has synced yet. They appear here as soon as they type their name or complete a step." : syncOn() ? "Enter your instructor key above to see live progress." : "No codes yet. Ask participants to open Course guide › My progress › Copy my progress code and paste it in the Zoom chat, then paste the chat above.")}</div>` : `
      <div class="section-h"><h2>Progress by module</h2><div class="legend"><span><i style="background:var(--surface-2);border:1px solid var(--line)"></i>not started</span><span><i style="background:color-mix(in srgb, var(--accent) 50%, var(--surface))"></i>in progress</span><span><i style="background:var(--accent)"></i>complete</span><span><i style="outline:2.5px solid var(--sea)"></i>where they are now</span></div></div>
      <div class="tbl-wrap" style="padding:8px"><table class="heat"><thead><tr><th class="n">Participant</th>${MODS.map(m => `<th title="${esc(m.title)}">M${m.n}</th>`).join("")}<th>Total</th></tr></thead><tbody>
      ${sorted.map(({ r, p }) => `<tr><td class="name">${esc(name(r))}</td>${MODS.map(m => { const v = mp(r.data, m.id); return `<td style="background:${heatBg(v)};color:${heatFg(v)}" class="${r.data.cur && r.data.cur.m === m.id ? "here" : ""}" title="${esc(name(r))} · M${m.n}: ${v}%">${v ? v : ""}</td>`; }).join("")}<td style="font-weight:800">${p}%</td></tr>`).join("")}
      </tbody></table></div>
      <div class="section-h"><h2>Participants</h2><button class="btn btn-ghost btn-sm" data-csv>${ICON.copy} Copy as CSV</button></div>
      <div class="tbl-wrap"><table class="t"><thead><tr><th>Participant</th><th class="num">Progress</th><th>Where now</th><th class="num">Quiz avg</th><th class="num">Labs done</th><th>Last active</th><th></th></tr></thead><tbody>
      ${sorted.map(({ r, p }) => { const d = r.data; const q = quizAvg(d); const lab = Object.values(d.labs || {}).filter(l => l.done).length; return `<tr><td>${esc(name(r))}</td><td class="num">${p}%</td><td>${d.cur && MOD[d.cur.m] ? `M${MOD[d.cur.m].n} · step ${d.cur.s + 1} <span style="color:var(--ink-3)">(${KIND[MOD[d.cur.m].steps[d.cur.s]?.kind] || ""})</span>` : "—"}</td><td class="num">${q === null ? "—" : q + "%"}</td><td class="num">${lab}/12</td><td>${ago(d.updatedAt || d.last)}</td><td>${r.live ? `<button class="btn btn-ghost btn-sm" data-rm="${esc(r.id)}" title="Remove from the class database">Remove</button>` : ""}</td></tr>`; }).join("")}
      </tbody></table></div>
      ${env.db ? `<div class="section-h"><h2>Reflections</h2><label class="sr" for="refSel">Module</label><select class="in" id="refSel" style="width:auto">${MODS.map(m => `<option value="${m.id}" ${dashSel === m.id ? "selected" : ""}>M${m.n} · ${esc(m.title)}</option>`).join("")}</select></div>
      <div data-refl style="display:grid;gap:8px"></div>` : ""}`}
    </div>`;
    $("[data-ikey]", main)?.addEventListener("click", async () => {
      const v = $("#ikey").value.trim(); if (!v) return;
      try { localStorage.setItem(IKEY, v); } catch (e) { }
      await loadLive(); if (env.liveErr) { toast("That key did not work"); }
      renderInstructor(main);
    });
    $("[data-refresh]", main)?.addEventListener("click", async () => { await loadLive(); renderInstructor(main); toast("Updated"); });
    $("[data-forget]", main)?.addEventListener("click", () => { try { localStorage.removeItem(IKEY); } catch (e) { } env.live = []; renderInstructor(main); });
    main.querySelectorAll("[data-rm]").forEach(b => b.addEventListener("click", async () => {
      if (!confirm("Remove this participant from the class database? Their own browser keeps their progress and will sync again if they continue.")) return;
      try { await rpc("qc_remove", { p_key: ikey(), p_pid: b.dataset.rm }); await loadLive(); renderInstructor(main); toast("Removed"); } catch (e) { toast("Could not remove (" + e.message + ")"); }
    }));
    $("[data-load]", main)?.addEventListener("click", () => {
      const found = decodeCodes($("#codes").value); const n = Object.keys(found).length;
      if (!n) { toast("No progress codes found in the pasted text"); return; }
      const r = loadRoster(); for (const [id, d] of Object.entries(found)) if (!r[id] || (r[id].last || 0) <= d.last) r[id] = d;
      try { localStorage.setItem(ROSTER, JSON.stringify(r)); } catch (e) { }
      loadRoster(); renderInstructor(main); toast(`${n} participant${n > 1 ? "s" : ""} updated`);
    });
    $("[data-clear]", main)?.addEventListener("click", () => { if (!confirm("Remove every participant from this dashboard? Their own progress is not affected.")) return; try { localStorage.removeItem(ROSTER); } catch (e) { } loadRoster(); renderInstructor(main); });
    if ($("[data-live]", main)) $("[data-live]", main).onclick = async () => {
      if (!env.db) { toast("The class record is not reachable"); return; }
      const v = { liveModule: $("#liveSel").value || null, message: $("#liveMsg").value.trim().slice(0, 200), updatedAt: Date.now() };
      try { await env.db.doc("class/state").set(v); toast("Published to the class"); } catch (e) { toast("Could not publish (" + (e.code || "error") + ")"); }
    };
    const rs = $("#refSel", main);
    const drawRefl = () => { const m = MOD[dashSel]; const ri = m.steps.findIndex(s => s.kind === "reflect"); const k = key(dashSel, ri); const items = ros.filter(r => r.data.reflect && r.data.reflect[k] && r.data.reflect[k].trim()); $("[data-refl]", main).innerHTML = `<p style="font-family:var(--font-ed);font-size:16px;color:var(--ink-2)">“${esc(m.steps[ri].prompt)}”</p>` + (items.length ? items.map(r => `<div class="refl"><b>${esc(name(r))}</b><p style="margin-top:4px;white-space:pre-wrap">${esc(r.data.reflect[k])}</p></div>`).join("") : `<div class="empty">No reflections for this module yet.</div>`); };
    if (rs) { rs.onchange = () => { dashSel = rs.value; drawRefl(); }; drawRefl(); }
    $("[data-csv]", main)?.addEventListener("click", () => { const rows = [["participant", "progress_pct", ...MODS.map(m => "M" + m.n), "quiz_avg", "labs_done", "last_active_iso"]].concat(sorted.map(({ r, p }) => [name(r), p, ...MODS.map(m => mp(r.data, m.id)), quizAvg(r.data) ?? "", Object.values(r.data.labs || {}).filter(l => l.done).length, new Date(r.data.updatedAt || r.data.last || 0).toISOString()])); copy(rows.map(r => r.map(x => `"${String(x).replace(/"/g, '""')}"`).join(",")).join("\n")); });
  }

  /* ───── Live banner ───── */
  function renderBanner() {
    const b = $("#liveBanner"); const lm = env.cls.liveModule;
    if (!lm && !env.cls.message) { b.hidden = true; return; }
    b.hidden = false;
    b.innerHTML = `${lm ? '<span class="live-dot" aria-hidden="true"></span>' : ""}<span>${lm && MOD[lm] ? `Live now: Module ${MOD[lm].n} · ${esc(MOD[lm].title)}` : "Message from your instructor"}</span>${env.cls.message ? `<span style="font-weight:600">· ${esc(env.cls.message)}</span>` : ""}${lm ? `<button data-golive>Go to live module</button>` : ""}`;
    b.querySelector("[data-golive]")?.addEventListener("click", () => go(lm, 0));
  }

  /* ───── Boot ───── */
  try {
    const qs = new URLSearchParams(location.search);
    if (qs.has("instructor")) localStorage.setItem("qc-instructor", "1");
    if (qs.has("participant")) localStorage.removeItem("qc-instructor");
    if (localStorage.getItem("qc-instructor") === "1") { env.instructor = true; loadRoster(); $("#instructorBtn").hidden = false; }
  } catch (e) { }
  $("#instructorBtn").onclick = () => go(parseHash().view === "instructor" ? "home" : "instructor");
  window.QC = {
    MOD, MODS, go, toast, copy, route: parseHash, state: () => P, pct: () => totalPct(), nextStep: () => P.cur && MOD[P.cur.m] ? [P.cur.m, P.cur.s] : firstOpen(),
    labDone: (m, s) => !!(P.labs[key(m, s)] && P.labs[key(m, s)].done), code: () => progressCode(),
    setAlias: v => { P.alias = v; persist(); if (parseHash().view === "home") render(); },
    replaceState: np => { P = migrateV2(Object.assign(blank(), np)); if (!P.pid) P.pid = newId(); persist(); render(); }
  };
  render(); setSave("local");
  if (syncOn()) {
    if (Object.keys(P.steps).length || P.alias) syncSoon(800);
    if (env.instructor) { const tick = async () => { if (parseHash().view === "instructor" && ikey()) { await loadLive(); if (parseHash().view === "instructor" && !document.activeElement?.matches("textarea,input")) renderInstructor($("#main")); } }; tick(); setInterval(tick, 20000); }
  }
  (async () => {
    if (!window.claude || !window.claude.use) return;
    const [user, db, sample] = await Promise.all([claude.use("user").catch(() => null), claude.use("db").catch(() => null), claude.use("sample").catch(() => null)]);
    env.user = user; env.sample = sample;
    if (user) { env.me = await user.me(); env.uid = env.me.id; env.owner = !!env.me.isOwner; }
    $("#who").innerHTML = env.me && env.me.id ? `<img src="${esc(env.me.avatarUrl)}" alt=""><span>${esc(env.me.name || P.alias || "You")}</span>` : "";
    if (db && env.uid) {
      env.db = db;
      try {
        const snap = await db.doc("progress/" + env.uid).get();
        if (snap.exists) { const d = snap.data(); if ((d.last || 0) >= (P.last || 0)) { P = migrateV2(Object.assign(blank(), JSON.parse(JSON.stringify(d)))); delete P.pct; delete P.updatedAt; try { localStorage.setItem(LS, JSON.stringify(P)); } catch (e) { } } else flush(); }
        else if (Object.keys(P.steps).length) flush();
        setSave("ok");
      } catch (e) { setSave("local"); }
      const t = setTimeout(() => { }, 10000);
      db.doc("class/state").onSnapshot(s => { clearTimeout(t); env.cls = s.exists ? s.data() : {}; renderBanner(); renderRail(); }, () => { });
      if (env.owner) {
        env.instructor = true; $("#instructorBtn").hidden = false;
        db.collection("progress").onSnapshot(s => { env.roster = s.docs.filter(d => d.id !== env.uid || true).map(d => ({ id: d.id, data: d.data() || {} })); if (parseHash().view === "instructor") renderInstructor($("#main")); }, () => { });
      }
    }
    $("#instructorBtn").onclick = () => go(parseHash().view === "instructor" ? "home" : "instructor");
    render();
    // If the participant was mid-course, gently offer resume on home
  })();
})();
