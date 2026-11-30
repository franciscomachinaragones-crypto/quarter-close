/* Animated SVG diagrams. Colors come from CSS tokens via classes. */
(function () {
  const css = `
  .dg text{font-family:var(--font-ui);fill:var(--diag-ink);font-size:13px}
  .dg .t-s{font-size:11px;fill:var(--ink-3)}
  .dg .t-b{font-weight:700}
  .dg .t-on{fill:var(--diag-on);font-weight:700}
  .dg .t-mono{font-family:var(--font-mono);font-size:11.5px}
  .dg .bx{fill:var(--surface);stroke:var(--line-strong);stroke-width:1.2}
  .dg .bx-a{fill:var(--diag-a);stroke:none}
  .dg .bx-soft{fill:var(--diag-soft);stroke:var(--diag-b);stroke-width:1.2}
  .dg .bx-warn{fill:var(--warn-bg);stroke:var(--warn);stroke-width:1.2}
  .dg .bx-bad{fill:var(--bad-bg);stroke:var(--bad);stroke-width:1.2}
  .dg .bx-ok{fill:var(--ok-bg);stroke:var(--ok);stroke-width:1.2}
  .dg .ln{stroke:var(--line-strong);stroke-width:1.6;fill:none}
  .dg .ln-a{stroke:var(--diag-a);stroke-width:2;fill:none}
  .dg .ln-b{stroke:var(--diag-b);stroke-width:2;fill:none}
  .dg .flow{stroke:var(--diag-b);stroke-width:2.4;fill:none;stroke-dasharray:7 7;animation:dgdash 1.1s linear infinite}
  .dg .flow-bad{stroke:var(--bad);stroke-width:1.6;fill:none;stroke-dasharray:4 5;animation:dgdash 1.6s linear infinite}
  .dg .dot{fill:var(--diag-b)}
  .dg .dot-a{fill:var(--diag-a)}
  .dg .dot-w{fill:var(--warn)}
  .dg .ar{fill:var(--line-strong)}
  .dg .pulse{animation:dgpulse 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
  .dg .spin{animation:dgspin 18s linear infinite;transform-box:fill-box;transform-origin:center}
  .dg .blink{animation:dgblink 2.4s ease-in-out infinite}
  .dg .tok{opacity:0;animation:dgtok 7s linear infinite}
  .dg .sweep{animation:dgsweep 4s ease-in-out infinite}
  @keyframes dgdash{to{stroke-dashoffset:-28}}
  @keyframes dgpulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
  @keyframes dgspin{to{transform:rotate(360deg)}}
  @keyframes dgblink{0%,100%{opacity:.25}50%{opacity:1}}
  @keyframes dgtok{0%{opacity:0}8%{opacity:1}85%{opacity:1}95%{opacity:0}100%{opacity:0}}
  @keyframes dgsweep{0%,100%{transform:translateY(0)}50%{transform:translateY(96px)}}
  `;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  function box(x, y, w, h, label, sub, cls = "bx", r = 10) {
    const on = cls === "bx-a";
    let s = `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
    const cy = sub ? y + h / 2 - 4 : y + h / 2 + 4.5;
    s += `<text x="${x + w / 2}" y="${cy}" text-anchor="middle" class="t-b ${on ? "t-on" : ""}">${esc(label)}</text>`;
    if (sub) s += `<text x="${x + w / 2}" y="${cy + 16}" text-anchor="middle" class="t-s" ${on ? 'style="fill:var(--diag-on);opacity:.85"' : ""}>${esc(sub)}</text>`;
    return s;
  }
  function dots(d, dur, n = 3, cls = "dot", r = 4.5) {
    let s = "";
    for (let i = 0; i < n; i++) s += `<circle r="${r}" class="${cls}"><animateMotion dur="${dur}s" begin="${(-dur * i / n).toFixed(2)}s" repeatCount="indefinite" path="${d}"/></circle>`;
    return s;
  }
  function flow(d, dur = 3, n = 3, cls = "dot") { return `<path class="ln" d="${d}"/>` + dots(d, dur, n, cls); }
  function arrowHead(x, y, dir = "r") {
    const p = { r: `${x},${y} ${x - 8},${y - 5} ${x - 8},${y + 5}`, d: `${x},${y} ${x - 5},${y - 8} ${x + 5},${y - 8}`, u: `${x},${y} ${x - 5},${y + 8} ${x + 5},${y + 8}`, l: `${x},${y} ${x + 8},${y - 5} ${x + 8},${y + 5}` }[dir];
    return `<polygon class="ar" points="${p}"/>`;
  }
  const svg = (w, h, body, label) => `<svg class="dg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${body}</svg>`;

  const D = {};

  D.valuechain = () => {
    const st = ["Capture", "Move", "Store", "Refine", "Define", "Use"];
    const sub = ["source systems", "ingestion", "data platform", "transformation", "semantic layer", "reports · SQL · AI"];
    let b = "";
    b += flow("M 70 70 L 790 70", 5, 6);
    st.forEach((s, i) => { b += box(18 + i * 132, 42, 112, 56, s, sub[i], i === 4 ? "bx-a" : "bx"); });
    b += `<text x="18" y="24" class="t-s">GOVERNED PATH · one definition, one number</text>`;
    // ungoverned copies
    b += `<text x="18" y="158" class="t-s">UNGOVERNED COPIES · each team re-does Refine & Define on its own extract</text>`;
    const outs = [["Treasury dashboard", "912.4"], ["IC deck", "925.1"], ["Regulatory return", "918.7"]];
    outs.forEach((o, i) => {
      const x = 330 + i * 160;
      b += `<path class="flow-bad" d="M 338 98 C 338 150, ${x + 60} 150, ${x + 60} 190"/>`;
      b += box(x, 190, 140, 56, o[0], "AUM USD " + o[1] + " bn", "bx-bad");
    });
    b += box(630, 120, 152, 44, "One governed AUM", "used by everyone", "bx-ok");
    b += `<path class="ln-b" d="M 700 98 L 700 120"/>`;
    return svg(800, 262, b, "Data value chain from capture to use, with ungoverned copies producing three different AUM figures");
  };

  D.grain = () => {
    let b = `<text x="20" y="24" class="t-s">TABLE: valuations · grain = one row per holding per quarter-end</text>`;
    const rows = [["H01", "2025-Q4", "4,210"], ["H01", "2026-Q1", "4,350"], ["H01", "2026-Q2", "4,480"], ["H01", "2026-Q3", "4,620"]];
    b += `<rect class="bx" x="20" y="36" width="380" height="186" rx="8"/>`;
    ["holding_id", "quarter", "fair_value_musd"].forEach((h, i) => b += `<text x="${40 + i * 120}" y="60" class="t-s t-b">${h}</text>`);
    rows.forEach((r, j) => r.forEach((c, i) => b += `<text x="${40 + i * 120}" y="${96 + j * 32}" class="t-mono">${c}</text>`));
    b += `<rect x="24" y="78" width="372" height="28" rx="4" style="fill:var(--diag-b);opacity:.18" class="sweep"/>`;
    b += box(440, 40, 340, 72, "SUM(fair_value) over all rows", "= 17,660  ✗  counts H01 four times", "bx-bad");
    b += box(440, 140, 340, 72, "WHERE quarter = '2026-Q3' → SUM", "= 4,620  ✓  one row per holding", "bx-ok");
    b += `<path class="flow-bad" d="M 400 110 L 440 76"/><path class="flow" d="M 400 190 L 440 176"/>`;
    return svg(800, 240, b, "Grain example: summing all quarters overstates the value; filtering one quarter is correct");
  };

  D.star = () => {
    let b = box(320, 110, 160, 70, "FACT: valuations", "holding · date · fair value", "bx-a", 12);
    const dims = [[60, 30, "DIM: holding", "company, entry year"], [580, 30, "DIM: sector", "Energy, Tech, …"], [60, 210, "DIM: date", "quarter, year"], [580, 210, "DIM: currency", "ISO code, FX rate"]];
    dims.forEach(d => {
      const cx = d[0] + 80, cy = d[1] + 30;
      const p = `M ${cx} ${cy} L 400 145`;
      b += flow(p, 2.6, 2);
      b += box(d[0], d[1], 160, 60, d[2], d[3], "bx-soft");
    });
    b += `<text x="400" y="200" text-anchor="middle" class="t-s">numbers you add up</text><text x="400" y="290" text-anchor="middle" class="t-s">dimensions = what you slice by (the rows/columns of a pivot)</text>`;
    return svg(800, 300, b, "Star schema with a valuations fact table connected to holding, sector, date and currency dimensions");
  };

  D.pipeline = () => {
    const L = [["Sources", "ERP · custodian · PMS · market data"], ["Ingest", "NiFi (batch) · Kafka (stream)"], ["Raw / bronze", "landed as-is"], ["Transform", "Spark · Snowpark · SQL → silver/gold"], ["Serve", "data products + semantic layer"], ["Consume", "BI · SQL · notebooks · apps · agents"]];
    let b = "";
    b += flow("M 60 100 L 760 100", 4.2, 7);
    L.forEach((l, i) => {
      const x = 12 + i * 132;
      b += `<rect class="${i === 4 ? "bx-a" : "bx"}" x="${x}" y="56" width="120" height="88" rx="10"/><text x="${x + 60}" y="80" text-anchor="middle" class="t-b ${i === 4 ? "t-on" : ""}">${esc(l[0])}</text>`;
      const words = l[1].split(" · ");
      words.forEach((w, j) => b += `<text x="${x + 60}" y="${102 + j * 14}" text-anchor="middle" class="t-s" ${i === 4 ? 'style="fill:var(--diag-on)"' : ""}>${esc(w)}</text>`);
    });
    b += `<rect class="bx-soft" x="12" y="176" width="776" height="44" rx="10"/>`;
    b += `<text x="400" y="203" text-anchor="middle" class="t-b">Governance across every layer: catalog · lineage · quality tests · access policies</text>`;
    for (let i = 0; i < 6; i++) b += `<path class="ln" style="stroke-dasharray:3 4" d="M ${72 + i * 132} 144 L ${72 + i * 132} 176"/>`;
    b += `<text x="12" y="34" class="t-s">SNOWFLAKE hosts raw, transform and serve layers in one governed platform</text>`;
    return svg(800, 236, b, "Data platform layers from sources to consumption, with governance across all layers");
  };

  D.batchstream = () => {
    let b = `<text x="20" y="30" class="t-b">Batch</text><text x="80" y="30" class="t-s">scheduled blocks · nightly / month-end</text>`;
    b += `<path class="ln" d="M 20 60 L 780 60"/>`;
    b += `<rect class="bx-a" width="70" height="30" rx="6" y="45"><animate attributeName="x" values="20;20;710;710" keyTimes="0;0.3;0.8;1" dur="5s" repeatCount="indefinite"/></rect>`;
    b += `<text x="400" y="96" text-anchor="middle" class="t-s">e.g. quarterly valuations, GL close, budget</text>`;
    b += `<text x="20" y="140" class="t-b">Streaming</text><text x="104" y="140" class="t-s">each event as it happens · seconds</text>`;
    b += `<path class="ln" d="M 20 170 L 780 170"/>` + dots("M 20 170 L 780 170", 3, 12, "dot", 5);
    b += `<text x="400" y="206" text-anchor="middle" class="t-s">e.g. market prices, payment monitoring, intraday cash</text>`;
    return svg(800, 220, b, "Batch moves data in scheduled blocks; streaming moves events continuously");
  };

  D.governance = () => {
    let b = `<circle cx="400" cy="150" r="120" class="ln" style="stroke-dasharray:5 7" />`;
    b += `<g class="spin"><circle cx="400" cy="30" r="6" class="dot"/><circle cx="520" cy="150" r="6" class="dot"/></g>`;
    b += `<g class="pulse">${box(330, 118, 140, 64, "Dataset", "portfolio_valuations", "bx-a", 32)}</g>`;
    const n = [["Owner", "accountable"], ["Steward", "definitions, quality"], ["Catalog", "what it means"], ["Lineage", "where it came from"], ["Access", "who sees what"]];
    n.forEach((x, i) => {
      const a = -Math.PI / 2 + i * 2 * Math.PI / 5, cx = 400 + Math.cos(a) * 205, cy = 150 + Math.sin(a) * 115;
      b += `<path class="ln-b" d="M 400 150 L ${cx} ${cy}" style="opacity:.5"/>`;
      b += box(cx - 70, cy - 24, 140, 48, x[0], x[1], "bx");
    });
    return svg(800, 300, b, "Governance around a dataset: owner, steward, catalog, lineage, access");
  };

  D.access = () => {
    let b = box(20, 100, 150, 90, "portfolio_holdings", "one table", "bx");
    b += box(250, 95, 150, 100, "Policy engine", "role · masking · rows", "bx-a");
    b += flow("M 170 145 L 250 145", 1.8, 2);
    const v = [["Finance analyst", "all regions · bank acct ****"], ["External auditor", "read-only · full columns"], ["AI agent role", "masked · no restricted cols"]];
    v.forEach((x, i) => {
      const y = 20 + i * 92;
      b += flow(`M 400 145 C 450 145, 450 ${y + 36}, 500 ${y + 36}`, 2.2, 2);
      b += box(500, y, 280, 72, x[0], x[1], i === 2 ? "bx-soft" : "bx");
    });
    return svg(800, 300, b, "One table passes through a policy engine and each role sees a different view");
  };

  D.mesh = (mode = "products") => {
    let b = "";
    const doms = ["Valuations", "Treasury", "Accounting", "Investments"];
    if (mode === "silos") {
      doms.forEach((d, i) => {
        const x = 30 + i * 195;
        b += box(x, 30, 160, 50, d, "source system", "bx");
        b += `<path class="flow-bad" d="M ${x + 80} 80 L ${x + 80} 140"/>`;
        b += box(x + 10, 140, 140, 46, "own copy + Excel", "own rules", "bx-bad");
        if (i < 3) b += `<path class="flow-bad" d="M ${x + 150} 163 L ${x + 205} 163"/>`;
      });
      b += `<text x="400" y="232" text-anchor="middle" class="t-b">Fast to start · then many versions of the truth</text>`;
    } else if (mode === "central") {
      doms.forEach((d, i) => { const x = 30 + i * 195; b += box(x, 20, 160, 46, d, "", "bx"); b += flow(`M ${x + 80} 66 L 400 120`, 3, 2); });
      b += box(290, 120, 220, 54, "Central BI team", "every request queues here", "bx-a");
      for (let i = 0; i < 6; i++) b += `<rect class="bx-warn" x="${300 + i * 34}" y="190" width="26" height="18" rx="4"><animate attributeName="opacity" values=".3;1;.3" dur="2s" begin="${i * .3}s" repeatCount="indefinite"/></rect>`;
      b += `<text x="400" y="232" text-anchor="middle" class="t-b">Trusted · but a bottleneck (tickets, weeks)</text>`;
    } else {
      b += `<rect class="bx-soft" x="20" y="96" width="760" height="56" rx="12"/><text x="400" y="129" text-anchor="middle" class="t-b">Shared platform + shared governance (catalog · policies · quality · lineage)</text>`;
      doms.forEach((d, i) => {
        const x = 30 + i * 195;
        b += `<g class="pulse">${box(x, 18, 160, 50, d + " product", "owned by the domain", "bx-a")}</g>`;
        b += flow(`M ${x + 80} 68 L ${x + 80} 96`, 1.4, 1);
      });
      const cons = ["BI report", "Excel", "SQL", "Streamlit", "AI agent"];
      cons.forEach((c, i) => { const x = 40 + i * 152; b += flow(`M ${x + 60} 152 L ${x + 60} 186`, 1.6, 1); b += box(x, 186, 120, 40, c, "", "bx"); });
    }
    return svg(800, 244, b, "Data architecture model: " + mode);
  };
  D.mesh.modes = [["silos", "Silos"], ["central", "Central team"], ["products", "Data products"]];

  D.product = () => {
    let b = "";
    const hex = (cx, cy, r) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + i * Math.PI / 3; return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`; }).join(" ");
    b += `<polygon class="bx-a pulse" points="${hex(230, 150, 92)}"/>`;
    b += `<text x="230" y="146" text-anchor="middle" class="t-on">Quarterly Portfolio</text><text x="230" y="164" text-anchor="middle" class="t-on">Valuations</text>`;
    const props = ["Discoverable", "Understandable", "Trustworthy", "Addressable", "Secure", "Interoperable"];
    props.forEach((p, i) => { const a = -Math.PI / 2 + i * Math.PI / 3, x = 230 + Math.cos(a) * 140, y = 150 + Math.sin(a) * 118; b += `<rect class="bx" x="${x - 58}" y="${y - 14}" width="116" height="28" rx="14"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" class="t-s t-b">${p}</text>`; });
    const doors = ["BI report", "Excel live link", "SQL worksheet", "Python notebook", "Streamlit app", "AI agent"];
    doors.forEach((d, i) => { const y = 24 + i * 46; b += flow(`M 330 150 C 450 150, 470 ${y + 16}, 560 ${y + 16}`, 2.6, 1); b += box(560, y, 200, 34, d, "", i === 5 ? "bx-soft" : "bx", 8); });
    b += `<text x="660" y="300" text-anchor="middle" class="t-s">one product · many doors · same policies</text>`;
    return svg(800, 310, b, "A data product with six properties, consumed through many tools");
  };

  D.semantic = () => {
    let b = "";
    const cons = ["CFO report", "Excel", "SQL worksheet", "AI agent"];
    cons.forEach((c, i) => { const x = 40 + i * 190; b += box(x, 16, 150, 54, c, "AUM = 925.1 bn", i === 3 ? "bx-soft" : "bx"); b += flow(`M ${x + 75} 118 L ${x + 75} 70`, 1.8, 2); });
    b += `<rect class="bx-a" x="20" y="118" width="760" height="70" rx="12"/>`;
    b += `<text x="400" y="146" text-anchor="middle" class="t-on">SEMANTIC LAYER</text><text x="400" y="168" text-anchor="middle" class="t-on t-mono" style="font-weight:400">AUM = SUM(fair_value_usd) WHERE drawn = TRUE AND date = quarter_end · FX = WM/R 4pm</text>`;
    ["holdings", "valuations", "fx_rates", "commitments"].forEach((t, i) => { const x = 60 + i * 180; b += flow(`M ${x + 70} 230 L ${x + 70} 188`, 2, 1); b += box(x, 230, 140, 40, t, "", "bx"); });
    return svg(800, 286, b, "Semantic layer defines AUM once; reports, Excel, SQL and AI agents receive the same number");
  };

  D.ontology = () => {
    const N = { fund: [110, 150, "Fund"], inv: [300, 70, "Investment"], co: [520, 70, "Portfolio Company"], sec: [720, 30, "Sector"], reg: [720, 130, "Region"], val: [300, 240, "Valuation"], cur: [520, 260, "Currency"], dt: [110, 270, "Date"] };
    const E = [["fund", "inv", "holds"], ["inv", "co", "is in"], ["co", "sec", "belongs to"], ["co", "reg", "operates in"], ["val", "inv", "measures"], ["val", "cur", "in"], ["val", "dt", "at"]];
    let b = "";
    E.forEach((e, i) => { const a = N[e[0]], c = N[e[1]]; const d = `M ${a[0]} ${a[1]} L ${c[0]} ${c[1]}`; b += `<path class="ln-b" d="${d}" style="opacity:.6"/>` + dots(d, 3 + i * .3, 1, "dot", 3.5); b += `<text x="${(a[0] + c[0]) / 2}" y="${(a[1] + c[1]) / 2 - 6}" text-anchor="middle" class="t-s t-b" style="paint-order:stroke;stroke:var(--surface-2);stroke-width:5px">${e[2]}</text>`; });
    Object.values(N).forEach((n, i) => { const w = n[2].length * 8 + 30; b += `<g class="${i % 3 === 0 ? "pulse" : ""}">${box(n[0] - w / 2, n[1] - 19, w, 38, n[2], "", i === 0 ? "bx-a" : "bx", 19)}</g>`; });
    return svg(800, 300, b, "Ontology of the fund: entities and relationships");
  };

  D.sql = () => {
    let b = "";
    const st = [["FROM", "holdings", "20 rows"], ["WHERE", "region = 'GCC'", "11 rows"], ["GROUP BY", "sector", "5 groups"], ["SELECT", "SUM(fair_value)", "5 totals"], ["ORDER BY", "total DESC", "sorted"]];
    b += flow("M 60 120 L 760 120", 4, 5);
    st.forEach((s, i) => {
      const x = 14 + i * 156;
      b += box(x, 70, 140, 100, "", "", i === 3 ? "bx-a" : "bx");
      b += `<text x="${x + 70}" y="100" text-anchor="middle" class="t-b t-mono ${i === 3 ? "t-on" : ""}">${s[0]}</text>`;
      b += `<text x="${x + 70}" y="124" text-anchor="middle" class="t-s t-mono" ${i === 3 ? 'style="fill:var(--diag-on)"' : ""}>${esc(s[1])}</text>`;
      b += `<text x="${x + 70}" y="152" text-anchor="middle" class="t-s" ${i === 3 ? 'style="fill:var(--diag-on)"' : ""}>${s[2]}</text>`;
    });
    b += `<text x="14" y="44" class="t-s">How the database processes a query (logical order). You write SELECT first, but it is applied after filtering and grouping.</text>`;
    const bars = [64, 42, 30, 18, 10];
    bars.forEach((w, i) => b += `<rect x="${14 + 156 * 4 + 16}" y="${190 + i * 9}" height="6" rx="3" style="fill:var(--diag-b)"><animate attributeName="width" values="0;${w * 1.6};${w * 1.6}" keyTimes="0;.4;1" dur="4s" repeatCount="indefinite"/></rect>`);
    return svg(800, 240, b, "Logical order of a SQL query: FROM, WHERE, GROUP BY, SELECT, ORDER BY");
  };

  D.workspace = () => {
    let b = `<g class="pulse">${box(310, 120, 180, 60, "Governed data product", "same data · same rules", "bx-a")}</g>`;
    const t = [[60, 30, "SQL worksheet", "quick questions"], [560, 30, "Notebook", "Python + SQL + narrative"], [60, 220, "Streamlit app", "tools for colleagues"], [560, 220, "BI report", "recurring views"]];
    t.forEach(x => { b += flow(`M 400 150 L ${x[0] + 90} ${x[1] + 28}`, 2.4, 2); b += box(x[0], x[1], 180, 56, x[2], x[3], "bx"); });
    return svg(800, 300, b, "Four workspace tools connected to one governed data product");
  };

  D.ml = () => {
    let pts = [];
    for (let i = 0; i < 24; i++) { const v = 150 - (i * 1.6) - 26 * Math.sin(i / 12 * 2 * Math.PI) + (i === 14 ? -62 : 0); pts.push([40 + i * 22, v]); }
    const line = "M " + pts.map(p => p.join(" ")).join(" L ");
    let b = `<text x="40" y="24" class="t-s">HISTORY (learn trend + seasonality)</text><text x="560" y="24" class="t-s">FORECAST (with interval)</text>`;
    b += `<path d="${line}" class="ln-a" style="stroke-dasharray:1000;stroke-dashoffset:1000"><animate attributeName="stroke-dashoffset" values="1000;0;0" keyTimes="0;.6;1" dur="6s" repeatCount="indefinite"/></path>`;
    const last = pts[23];
    let up = [], lo = [], mid = [];
    for (let k = 0; k < 10; k++) { const x = last[0] + k * 22, v = 150 - ((24 + k) * 1.6) - 26 * Math.sin((24 + k) / 12 * 2 * Math.PI); mid.push([x, v]); up.push([x, v - 8 - k * 3]); lo.push([x, v + 8 + k * 3]); }
    b += `<path d="M ${up.map(p => p.join(" ")).join(" L ")} L ${lo.reverse().map(p => p.join(" ")).join(" L ")} Z" style="fill:var(--diag-b);opacity:.22" class="blink"/>`;
    b += `<path d="M ${mid.map(p => p.join(" ")).join(" L ")}" class="ln-b" style="stroke-dasharray:5 5"/>`;
    const a = pts[14];
    b += `<circle cx="${a[0]}" cy="${a[1]}" r="9" style="fill:none;stroke:var(--bad);stroke-width:2.5" class="pulse"/><text x="${a[0] + 14}" y="${a[1] - 4}" class="t-s t-b" style="fill:var(--bad)">anomaly: look here</text>`;
    b += `<path class="ln" d="M 40 240 L 780 240"/>`;
    return svg(800, 256, b, "Line chart: learned history, a flagged anomaly and a forecast with a widening interval");
  };

  D.llm = () => {
    let b = `<rect class="bx-soft" x="20" y="30" width="330" height="200" rx="12"/><text x="36" y="54" class="t-b">Context window</text>`;
    [["Instructions", "role, rules, format"], ["Your data", "governed extract / query result"], ["Conversation", "question so far"]].forEach((c, i) => b += box(36, 68 + i * 52, 298, 42, c[0], c[1], "bx", 8));
    b += box(380, 100, 120, 60, "Model", "predicts next token", "bx-a");
    b += flow("M 350 130 L 380 130", 1.2, 1);
    const toks = ["Q3", "fair", "value", "of", "tech", "holdings", "fell", "3.1%", "[row 7]"];
    b += `<rect class="bx" x="530" y="96" width="250" height="68" rx="10"/>`;
    { let cx = 544, cy = 122; toks.forEach((t, i) => { const w = t.length * 7.4 + 8; if (cx + w > 772) { cx = 544; cy += 24; } b += `<text x="${cx}" y="${cy}" class="t-mono tok" style="animation-delay:${i * .55}s">${t}</text>`; cx += w; }); }
    b += flow("M 500 130 L 530 130", 1.2, 1);
    b += `<text x="655" y="190" text-anchor="middle" class="t-s">one token at a time · grounded in context</text>`;
    return svg(800, 246, b, "Context window with instructions, data and conversation feeding a model that produces tokens");
  };

  D.rag = () => {
    let b = `<text x="20" y="26" class="t-b">RAG · documents</text>`;
    const r1 = [["Question", ""], ["Search index", "Cortex Search"], ["Top passages", "+ citations"], ["Model", "answers from them"], ["Answer", "with sources"]];
    r1.forEach((s, i) => { b += box(20 + i * 156, 40, 136, 52, s[0], s[1], i === 3 ? "bx-a" : "bx"); });
    b += flow("M 156 66 L 176 66 M 312 66 L 332 66 M 468 66 L 488 66 M 624 66 L 644 66", 1.4, 4);
    b += `<text x="20" y="146" class="t-b">Text-to-SQL · tables</text>`;
    const r2 = [["Question", ""], ["Semantic model", "definitions"], ["SQL", "written by model"], ["Run as the user", "policies apply"], ["Answer", "+ query shown"]];
    r2.forEach((s, i) => { b += box(20 + i * 156, 160, 136, 52, s[0], s[1], i === 3 ? "bx-soft" : (i === 1 ? "bx-a" : "bx")); });
    b += flow("M 156 186 L 176 186 M 312 186 L 332 186 M 468 186 L 488 186 M 624 186 L 644 186", 1.4, 4);
    return svg(800, 228, b, "RAG for documents and text-to-SQL for tables");
  };

  D.agentloop = () => {
    let b = `<circle cx="300" cy="150" r="105" class="ln-b" style="stroke-dasharray:6 6"/>`;
    b += `<circle r="8" class="dot-a"><animateMotion dur="6s" repeatCount="indefinite" path="M 300 45 A 105 105 0 1 1 299.9 45"/></circle>`;
    b += box(230, 122, 140, 56, "Goal", "explain Q3 movement", "bx-a", 28);
    b += box(240, 22, 120, 44, "Think", "decide next step", "bx");
    b += box(380, 190, 120, 44, "Act", "call a tool", "bx");
    b += box(100, 190, 120, 44, "Observe", "read the result", "bx");
    const tools = ["run_sql", "search_docs", "read_file", "forecast"];
    tools.forEach((t, i) => { const y = 40 + i * 56; b += flow(`M 500 212 C 560 212, 560 ${y + 20}, 600 ${y + 20}`, 2.4, 1); b += `<rect class="bx-soft" x="600" y="${y}" width="170" height="40" rx="8"/><text x="685" y="${y + 25}" text-anchor="middle" class="t-mono">${t}()</text>`; });
    b += `<text x="685" y="276" text-anchor="middle" class="t-s">tools provided by the harness</text>`;
    return svg(800, 290, b, "Agent loop: think, act, observe around a goal, with tools");
  };

  D.harness = () => {
    const L = [["Human in the loop", "var(--diag-soft)"], ["Observability & logs", "var(--surface)"], ["Permissions & guardrails", "var(--diag-soft)"], ["Context & memory", "var(--surface)"], ["Skills", "var(--diag-soft)"], ["Tools & connectors", "var(--surface)"], ["Instructions", "var(--diag-soft)"]];
    let b = "";
    L.forEach((l, i) => { const p = i * 24; b += `<rect x="${20 + p}" y="${12 + p}" width="${760 - 2 * p}" height="${376 - 2 * p}" rx="18" style="fill:${l[1]};stroke:var(--line-strong);stroke-width:1"/><text x="${36 + p}" y="${30 + p}" class="t-s t-b">${l[0].toUpperCase()}</text>`; });
    b += `<g class="pulse">${box(330, 186, 140, 50, "Model", "reasoning + language", "bx-a", 25)}</g>`;
    b += `<circle r="5" class="dot"><animateMotion dur="5s" repeatCount="indefinite" path="M 470 211 L 620 211 L 620 256 L 180 256 L 180 211 L 330 211"/></circle>`;
    return svg(800, 400, b, "Harness layers surrounding the model: instructions, tools, skills, context, permissions, logs, human in the loop");
  };

  D.skills = () => {
    let b = `<text x="20" y="24" class="t-s">WHAT THE AGENT SEES · progressive disclosure</text>`;
    b += `<rect class="bx-soft" x="20" y="36" width="250" height="230" rx="12"/><text x="36" y="60" class="t-b">1 · Always loaded</text><text x="36" y="76" class="t-s">name + description of every skill</text>`;
    ["variance-commentary", "fx-reconciliation", "board-pack-format", "anomaly-triage", "…120 more"].forEach((s, i) => b += `<rect class="bx" x="36" y="${90 + i * 34}" width="218" height="26" rx="6" ${i === 0 ? 'style="stroke:var(--diag-b);stroke-width:2.5"' : ""}/><text x="46" y="${107 + i * 34}" class="t-mono">${s}</text>`);
    b += `<rect class="bx" x="300" y="36" width="230" height="230" rx="12"/><text x="316" y="60" class="t-b">2 · On trigger</text><text x="316" y="76" class="t-s">full SKILL.md instructions</text>`;
    ["Inputs", "Steps 1–4", "Output format", "Guardrails"].forEach((s, i) => b += `<rect class="bx-soft" x="316" y="${92 + i * 40}" width="198" height="30" rx="6"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.25;.35;.9;1" dur="6s" repeatCount="indefinite"/></rect><text x="328" y="${112 + i * 40}" class="t-s t-b"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.25;.35;.9;1" dur="6s" repeatCount="indefinite"/>${s}</text>`);
    b += `<rect class="bx" x="560" y="36" width="220" height="230" rx="12"/><text x="576" y="60" class="t-b">3 · Only if needed</text><text x="576" y="76" class="t-s">resources</text>`;
    ["materiality_policy.md", "template.docx", "examples/q2.md"].forEach((s, i) => b += `<rect class="bx-soft" x="576" y="${92 + i * 40}" width="188" height="30" rx="6"><animate attributeName="opacity" values="0;0;0;1;1;0" keyTimes="0;.4;.5;.6;.9;1" dur="6s" repeatCount="indefinite"/></rect><text x="588" y="${112 + i * 40}" class="t-mono"><animate attributeName="opacity" values="0;0;0;1;1;0" keyTimes="0;.4;.5;.6;.9;1" dur="6s" repeatCount="indefinite"/>${s}</text>`);
    b += `<path class="flow" d="M 254 103 L 316 107"/><path class="flow" d="M 514 107 L 576 107"/>`;
    return svg(800, 280, b, "Progressive disclosure of skills: descriptions always loaded, instructions on trigger, resources only if needed");
  };

  D.sfskills = (mode = "add") => {
    let b = "";
    if (mode === "add") {
      const S = [["1 · Write", "SKILL.md", ["name + description", "steps, output, guardrails", "resource files"]],
                 ["2 · Store", "stage or Git repo", ["one folder per skill", "Git keeps versions", "owner reviews changes"]],
                 ["3 · Attach", "to a Cortex Agent", ["Snowsight › agent", "Skills tab › Add skill", "agent tools already set"]],
                 ["4 · Grant & test", "who may use it", ["GRANT USAGE ON AGENT", "2 questions that trigger", "1 that must not"]]];
      S.forEach((s, i) => {
        const x = 14 + i * 196;
        b += box(x, 40, 170, 62, s[0], s[1], i === 2 ? "bx-a" : "bx");
        s[2].forEach((t, j) => b += `<text x="${x + 85}" y="${132 + j * 20}" text-anchor="middle" class="t-s">${t}</text>`);
        if (i < 3) b += flow(`M ${x + 170} 71 L ${x + 196} 71`, 1.2, 1, "dot-a", 4);
      });
      b += `<text x="400" y="224" text-anchor="middle" class="t-s">Done once by the data/AI team (or by a business user as a personal skill in Snowflake Intelligence)</text>`;
      return svg(800, 240, b, "Four steps to add a skill to Snowflake: write SKILL.md, store it in a stage or Git, attach it to a Cortex Agent, grant and test");
    }
    b += box(14, 24, 190, 58, "Noura asks", "“Explain the Q3 movements”", "bx-ok");
    b += box(300, 18, 200, 70, "Cortex Agent", "reads every skill's description", "bx-a");
    b += `<rect class="bx-soft" x="290" y="128" width="220" height="112" rx="12"/><text x="400" y="148" text-anchor="middle" class="t-s">stage or Git repository</text>`;
    ["variance-commentary/", "  SKILL.md  ← loaded", "  materiality_policy.md"].forEach((t, i) => b += `<text x="306" y="${174 + i * 22}" class="t-mono">${t}</text>`);
    b += box(596, 14, 190, 56, "Cortex Analyst", "figures · semantic view", "bx");
    b += box(596, 92, 190, 56, "Cortex Search", "drivers · IC memos", "bx");
    b += box(596, 178, 190, 56, "DRAFT commentary", "Noura approves", "bx-ok");
    b += flow("M 204 53 L 300 53", 2, 2, "dot-a", 4);
    b += flow("M 400 88 L 400 128", 1.6, 2, "dot-a", 4);
    b += flow("M 500 42 L 596 42", 2, 2, "dot", 4);
    b += flow("M 500 62 L 596 120", 2, 2, "dot", 4);
    b += flow("M 510 200 L 596 206", 2, 2, "dot-a", 4);
    b += `<text x="252" y="44" text-anchor="middle" class="t-s">1</text><text x="414" y="112" class="t-s">2 matches → load</text><text x="548" y="34" text-anchor="middle" class="t-s">3</text><text x="552" y="194" class="t-s">4</text>`;
    return svg(800, 250, b, "Using a skill in Snowflake: the agent matches the question to a skill description, loads its SKILL.md from a stage or Git, calls Cortex Analyst and Cortex Search, and returns a draft for approval");
  };
  D.sfskills.modes = [["add", "Adding a skill"], ["run", "Using it"]];
  D.sfskills.def = "add";

  D.multiagent = (mode = "orchestrator") => {
    let b = "";
    const human = (x, y) => box(x, y, 130, 50, "Noura (human)", "approves & sends", "bx-ok");
    if (mode === "sequential") {
      const a = ["Data agent", "Analysis agent", "Writer agent", "Compliance agent"];
      a.forEach((n, i) => { b += box(14 + i * 158, 90, 140, 56, n, ["reads products", "forecast, variance", "commentary skill", "disclosure rules"][i], "bx"); if (i < 3) b += flow(`M ${154 + i * 158} 118 L ${172 + i * 158} 118`, 1.2, 1, "dot-a", 4); });
      b += flow("M 614 118 L 650 118", 1.2, 1, "dot-a", 4); b += human(650, 93);
      b += `<text x="400" y="200" text-anchor="middle" class="t-s">fixed order · predictable · easy to audit</text>`;
    } else if (mode === "orchestrator") {
      b += box(320, 20, 160, 56, "Orchestrator", "plans & combines", "bx-a");
      const w = ["Data agent", "Forecast agent", "Anomaly agent", "Writer agent"];
      w.forEach((n, i) => { const x = 30 + i * 190; b += `<path class="ln" d="M 400 76 L ${x + 75} 150"/>` + dots(`M 400 76 L ${x + 75} 150`, 2.4, 1, "dot-a", 4) + dots(`M ${x + 75} 150 L 400 76`, 2.4, 1, "dot", 4); b += box(x, 150, 150, 50, n, "worker", "bx"); });
      b += flow("M 480 48 L 620 48", 2, 1); b += human(620, 23);
      b += `<text x="200" y="250" text-anchor="middle" class="t-s">workers run in parallel</text>`;
    } else {
      b += box(80, 90, 170, 60, "Maker agent", "drafts commentary", "bx-a");
      b += box(420, 90, 170, 60, "Checker agent", "materiality, tone, evidence", "bx-soft");
      b += `<path class="ln" d="M 250 110 L 420 110"/>` + dots("M 250 110 L 420 110", 2, 1, "dot-a", 4);
      b += `<path class="ln" d="M 420 132 L 250 132" style="stroke:var(--warn)"/>` + dots("M 420 132 L 250 132", 2, 1, "dot-w", 4);
      b += `<text x="335" y="100" text-anchor="middle" class="t-s">draft</text><text x="335" y="152" text-anchor="middle" class="t-s">corrections</text>`;
      b += flow("M 590 120 L 640 120", 1.4, 1); b += human(640, 95);
      b += `<text x="400" y="210" text-anchor="middle" class="t-s">the four-eyes principle, automated · then a human signs</text>`;
    }
    return svg(800, 270, b, "Multi-agent pattern: " + mode);
  };
  D.multiagent.modes = [["sequential", "Sequential"], ["orchestrator", "Orchestrator–workers"], ["makerchecker", "Maker–checker"]];

  D.starrows = (mode = "tables") => {
    const top = 50, rowY = i => top + 44 + i * 24;
    const HOLD = [["H01", "Najd Energy Co", "Energy", 0.5], ["H06", "Atlas Cloud Systems", "Technology", 2.5], ["H13", "Lumen Semiconductors", "Technology", 4.5]];
    const FACT = [["H01", "2026-Q2", 24133], ["H01", "2026-Q3", 23650], ["H06", "2026-Q2", 8829], ["H06", "2026-Q3", 8760], ["H13", "2026-Q2", 5900], ["H13", "2026-Q3", 6990]];
    const QTR = [["2026-Q2", "2026-06-30", 1.5], ["2026-Q3", "2026-09-30", 3.5]];
    const A = { x: 10, w: 330 }, F = { x: 365, w: 215 }, Q = { x: 610, w: 180 };
    const n = v => v.toLocaleString("en-US");
    const isOn = q => mode === "wrong" || (mode === "q3" && q === "2026-Q3");
    const hl = (x, y, w, cls) => `<rect x="${x}" y="${y - 16}" width="${w}" height="22" rx="4" style="fill:var(${cls});opacity:.22"/>`;
    let b = "";
    b += `<text x="${A.x}" y="18" class="t-b">DIM_HOLDING</text><text x="${A.x}" y="36" class="t-s">dimension · 1 row = 1 holding</text>`;
    b += `<text x="${F.x}" y="18" class="t-b" style="fill:var(--diag-a)">FACT_VALUATION</text><text x="${F.x}" y="36" class="t-s">fact · 1 row = 1 holding × 1 quarter</text>`;
    b += `<text x="${Q.x}" y="18" class="t-b">DIM_QUARTER</text><text x="${Q.x}" y="36" class="t-s">dimension · 1 row = 1 quarter</text>`;
    b += `<rect class="bx-soft" x="${A.x}" y="${top}" width="${A.w}" height="178" rx="8"/>`;
    b += `<rect class="bx" x="${F.x}" y="${top}" width="${F.w}" height="178" rx="8" style="stroke:var(--diag-a);stroke-width:2"/>`;
    b += `<rect class="bx-soft" x="${Q.x}" y="${top}" width="${Q.w}" height="178" rx="8"/>`;
    [["holding_id", A.x + 10], ["company", A.x + 80], ["sector", A.x + 248]].forEach(h => b += `<text x="${h[1]}" y="${top + 20}" class="t-s t-b">${h[0]}</text>`);
    [["holding_id", F.x + 10, "start"], ["quarter", F.x + 80, "start"], ["fair_value", F.x + F.w - 10, "end"]].forEach(h => b += `<text x="${h[1]}" y="${top + 20}" text-anchor="${h[2]}" class="t-s t-b">${h[0]}</text>`);
    [["quarter", Q.x + 10], ["quarter_end", Q.x + 84]].forEach(h => b += `<text x="${h[1]}" y="${top + 20}" class="t-s t-b">${h[0]}</text>`);
    b += `<path class="ln" d="M ${A.x + 6} ${top + 28} L ${A.x + A.w - 6} ${top + 28} M ${F.x + 6} ${top + 28} L ${F.x + F.w - 6} ${top + 28} M ${Q.x + 6} ${top + 28} L ${Q.x + Q.w - 6} ${top + 28}"/>`;
    const AR = A.x + A.w, FR = F.x + F.w;
    FACT.forEach((f, i) => {
      const h = HOLD.find(x => x[0] === f[0]), q = QTR.find(x => x[0] === f[1]);
      const on = isOn(f[1]);
      const cls = mode === "wrong" ? "flow-bad" : on && mode === "q3" ? "ln-b" : "ln";
      const op = mode === "q3" && !on ? .35 : 1;
      const y1 = rowY(h[2 + 1]) - 4, y2 = rowY(i) - 4, y3 = rowY(q[2]) - 4;
      b += `<path class="${cls}" style="opacity:${op}" d="M ${AR} ${y1} C ${AR + 20} ${y1}, ${F.x - 20} ${y2}, ${F.x} ${y2}"/>`;
      b += `<path class="${cls}" style="opacity:${op}" d="M ${FR} ${y2} C ${FR + 20} ${y2}, ${Q.x - 20} ${y3}, ${Q.x} ${y3}"/>`;
    });
    HOLD.forEach(h => {
      const y = rowY(h[3]);
      if (mode !== "tables") b += hl(A.x + 242, y, 84, "--diag-b");
      b += `<text x="${A.x + 10}" y="${y}" class="t-mono t-b">${h[0]}</text><text x="${A.x + 80}" y="${y}">${h[1]}</text><text x="${A.x + 248}" y="${y}">${h[2]}</text>`;
    });
    FACT.forEach((f, i) => {
      const y = rowY(i), on = isOn(f[1]);
      if (mode !== "tables" && on) b += hl(F.x + 4, y, F.w - 8, mode === "wrong" ? "--bad" : "--diag-b");
      const dim = mode === "q3" && !on ? ' style="opacity:.4"' : "";
      b += `<g${dim}><text x="${F.x + 10}" y="${y}" class="t-mono t-b">${f[0]}</text><text x="${F.x + 80}" y="${y}" class="t-mono t-b">${f[1]}</text><text x="${FR - 10}" y="${y}" text-anchor="end" class="t-mono">${n(f[2])}</text></g>`;
    });
    QTR.forEach(q => {
      const y = rowY(q[2]), on = isOn(q[0]);
      if (mode !== "tables" && on) b += hl(Q.x + 4, y, Q.w - 8, mode === "wrong" ? "--bad" : "--diag-b");
      b += `<text x="${Q.x + 10}" y="${y}" class="t-mono t-b">${q[0]}</text><text x="${Q.x + 84}" y="${y}" class="t-mono">${q[1]}</text>`;
    });
    b += `<text x="10" y="${top + 198}" class="t-s">Excerpt: 3 of 20 holdings and 2 of 8 quarters of the course portfolio (synthetic, USD m). Keys in bold join the tables.</text>`;
    const by = top + 218;
    if (mode === "tables") {
      b += box(10, by, 250, 60, "Fact table", "long · the numbers you add", "bx-a");
      b += box(275, by, 250, 60, "Dimension tables", "short · what you filter and group by", "bx-soft");
      b += box(540, by, 250, 60, "Keys", "holding_id and quarter join them", "bx");
    } else {
      const ok = mode === "q3";
      b += `<rect class="bx" x="10" y="${by}" width="440" height="100" rx="10"/>`;
      const L = ["SELECT h.sector, SUM(v.fair_value)", "FROM fact_valuation v", "JOIN dim_holding h ON h.holding_id = v.holding_id", ok ? "WHERE v.quarter = '2026-Q3'" : "-- WHERE v.quarter = '2026-Q3'  (forgotten)", "GROUP BY h.sector"];
      L.forEach((l, i) => b += `<text x="24" y="${by + 22 + i * 17}" class="t-mono" ${i === 3 ? `style="fill:var(${ok ? "--ok" : "--bad"});font-weight:700"` : ""}>${esc(l)}</text>`);
      b += `<rect class="${ok ? "bx-ok" : "bx-bad"}" x="470" y="${by}" width="320" height="100" rx="10"/>`;
      b += `<text x="486" y="${by + 24}" class="t-b">${ok ? "Result ✓ one row per holding" : "Result ✗ each holding counted twice"}</text>`;
      const R = ok ? [["Energy", "23,650", "H01 only"], ["Technology", "15,750", "8,760 + 6,990"]] : [["Energy", "47,783", "Q2 + Q3"], ["Technology", "30,479", "Q2 + Q3, two holdings"]];
      R.forEach((r, i) => { const y = by + 54 + i * 28; b += `<text x="486" y="${y}">${r[0]}</text><text x="626" y="${y}" text-anchor="end" class="t-mono t-b">${r[1]}</text><text x="640" y="${y}" class="t-s">${esc(r[2])}</text>`; });
    }
    return svg(800, mode === "tables" ? by + 70 : by + 110, b, "Star schema with example rows: a valuation fact table joined to holding and quarter dimension tables by their keys" + (mode === "q3" ? ", filtered to 2026-Q3 and grouped by sector" : mode === "wrong" ? ", grouped by sector without a quarter filter, which double counts" : ""));
  };
  D.starrows.modes = [["tables", "The tables"], ["q3", "Fair value by sector, Q3"], ["wrong", "Same query, no quarter filter"]];
  D.starrows.def = "tables";

  D.accessflow = (mode = "confidential") => {
    const conf = mode === "confidential";
    const lanes = [["Requester", "analyst, agent owner"], ["Data steward", "knows the data"], ["Data owner", "accountable, decides"], ["Platform team", "implements the grant"]];
    const LT = i => 40 + i * 66, LH = 58, X = c => 162 + c * 104, W = 98;
    let b = `<text x="10" y="24" class="t-s">${conf ? "CONFIDENTIAL DATA · the owner decides, the platform implements" : "INTERNAL DATA · the steward can approve against the owner's standing rules"}</text>`;
    lanes.forEach((l, i) => {
      b += `<rect x="10" y="${LT(i)}" width="780" height="${LH}" rx="8" style="fill:var(--surface-2);stroke:var(--line)"/>`;
      b += `<text x="20" y="${LT(i) + 26}" class="t-b">${l[0]}</text><text x="20" y="${LT(i) + 42}" class="t-s">${l[1]}</text>`;
    });
    const S = conf ? [
      [0, 0, "1 · Request", "purpose, scope"], [1, 1, "2 · Review", "minimum data"], [2, 2, "3 · Decide", "yes · limits · no"],
      [3, 3, "4 · Grant role", "with expiry"], [0, 4, "5 · Use", "policies apply"], [2, 5, "6 · Recertify", "every quarter"]
    ] : [
      [0, 0, "1 · Request", "purpose, scope"], [1, 1, "2 · Review", "and approve"], [3, 3, "3 · Grant role", "with expiry"],
      [0, 4, "4 · Use", "policies apply"], [1, 5, "5 · Recertify", "every quarter"]
    ];
    const cx = s => X(s[1]) + W / 2, cy = s => LT(s[0]) + LH / 2;
    let d = `M ${cx(S[0])} ${cy(S[0])}`; S.slice(1).forEach(s => d += ` L ${cx(s)} ${cy(s)}`);
    b += flow(d, 7, 4);
    if (!conf) b += `<rect class="bx" x="${X(2)}" y="${LT(2) + 8}" width="${W}" height="${LH - 16}" rx="8" style="stroke-dasharray:4 4;opacity:.6"/><text x="${X(2) + W / 2}" y="${LT(2) + 27}" text-anchor="middle" class="t-s">set rules once,</text><text x="${X(2) + W / 2}" y="${LT(2) + 41}" text-anchor="middle" class="t-s">not per request</text>`;
    S.forEach((s, i) => b += box(X(s[1]), LT(s[0]) + 6, W, LH - 12, s[2], s[3], (conf && s[0] === 2 && i === 2) || (!conf && s[0] === 1 && i === 1) ? "bx-a" : s[0] === 3 ? "bx-soft" : "bx", 8));
    b += `<path class="flow-bad" d="M ${cx(S[1]) + W / 2 - 4} ${cy(S[1]) - 18} C 400 ${LT(0) + 4}, 300 ${LT(0) + 4}, ${cx(S[0]) + W / 2} ${cy(S[0]) - 8}"/>`;
    b += `<text x="${X(1) + W + 6}" y="${LT(0) + 14}" class="t-s" style="fill:var(--bad)">or: rejected, with a reason</text>`;
    b += `<rect class="bx-soft" x="10" y="${LT(4) + 6}" width="780" height="36" rx="8"/><text x="400" y="${LT(4) + 29}" text-anchor="middle" class="t-b">Audit trail: every request, decision, grant, query and revocation is recorded</text>`;
    return svg(800, LT(4) + 50, b, conf ? "Access request flow for confidential data: requester asks, steward reviews, owner decides, platform grants a time-bound role, requester uses the data, owner recertifies quarterly" : "Access request flow for internal data: requester asks, steward reviews and approves against the owner's rules, platform grants the role, steward recertifies");
  };
  D.accessflow.modes = [["internal", "Internal data"], ["confidential", "Confidential data"]];

  D.bridge = () => {
    const y = v => 250 - (v - 905) * 8;
    const S = [["Treasury dashboard", 912.4, "total"], ["Scope: undrawn", 9.4], ["Valuation timing", 2.2], ["Cut-off date", 1.9], ["FX source", -0.8], ["Unexplained", 0], ["IC deck", 925.1, "total"]];
    let b = `<text x="20" y="24" class="t-s">RECONCILIATION BRIDGE · AUM, USD bn · from the Treasury figure to the IC deck figure</text>`;
    b += `<path class="ln" d="M 40 250 L 790 250"/><text x="40" y="268" class="t-s">axis starts at 905</text>`;
    let run = 0; const bw = 78, gap = 28;
    S.forEach((s, i) => {
      const x = 50 + i * (bw + gap);
      let top, bot, cls, lab;
      if (s[2] === "total") { top = y(s[1]); bot = 250; cls = "bx-a"; lab = s[1].toFixed(1); run = s[1]; }
      else { const a = run, c = run + s[1]; top = y(Math.max(a, c)); bot = y(Math.min(a, c)); cls = s[1] > 0 ? "bx-soft" : s[1] < 0 ? "bx-warn" : "bx-ok"; lab = (s[1] > 0 ? "+" : s[1] < 0 ? "−" : "±") + Math.abs(s[1]).toFixed(1); run = c; }
      const h = Math.max(3, bot - top);
      b += `<rect class="${cls}" x="${x}" y="${top}" width="${bw}" height="${h}" rx="4"/>`;
      b += `<text x="${x + bw / 2}" y="${top - 8}" text-anchor="middle" class="t-b">${lab}</text>`;
      const words = s[0].split(" "); const l1 = words.slice(0, Math.ceil(words.length / 2)).join(" "), l2 = words.slice(Math.ceil(words.length / 2)).join(" ");
      b += `<text x="${x + bw / 2}" y="286" text-anchor="middle" class="t-s">${esc(l1)}</text><text x="${x + bw / 2}" y="300" text-anchor="middle" class="t-s">${esc(l2)}</text>`;
      if (i < S.length - 1) b += `<path class="flow" d="M ${x + bw} ${y(run)} L ${x + bw + gap} ${y(run)}"/>`;
    });
    return svg(800, 310, b, "Waterfall bridge from the Treasury AUM of 912.4 billion to the IC deck AUM of 925.1 billion: scope plus 9.4, valuation timing plus 2.2, cut-off plus 1.9, FX source minus 0.8, unexplained zero");
  };

  D.joins = (mode = "inner") => {
    const L = mode === "fanout" ? { name: "VALUATIONS_Q3", cols: ["holding_id", "fair_value"], rows: [["H01", "23,650"], ["H06", "8,760"]] } : { name: "HOLDINGS", cols: ["holding_id", "company"], rows: [["H01", "Najd Energy Co"], ["H06", "Atlas Cloud Systems"], ["H21", "Oasis Ventures (new)"]] };
    const R = mode === "fanout" ? { name: "DEAL_TEAM", cols: ["holding_id", "analyst"], rows: [["H01", "Sara"], ["H01", "Khalid"], ["H06", "Omar"]] } : { name: "VALUATIONS_Q3", cols: ["holding_id", "fair_value"], rows: [["H01", "23,650"], ["H06", "8,760"]] };
    const RES = mode === "inner" ? [["H01", "Najd Energy Co", "23,650"], ["H06", "Atlas Cloud Systems", "8,760"]]
      : mode === "left" ? [["H01", "Najd Energy Co", "23,650"], ["H06", "Atlas Cloud Systems", "8,760"], ["H21", "Oasis Ventures (new)", "NULL"]]
        : [["H01", "23,650", "Sara"], ["H01", "23,650", "Khalid"], ["H06", "8,760", "Omar"]];
    const resCols = mode === "fanout" ? ["holding_id", "fair_value", "analyst"] : ["holding_id", "company", "fair_value"];
    const sql = mode === "inner" ? "FROM holdings h JOIN valuations_q3 v ON v.holding_id = h.holding_id" : mode === "left" ? "FROM holdings h LEFT JOIN valuations_q3 v ON v.holding_id = h.holding_id" : "FROM valuations_q3 v JOIN deal_team d ON d.holding_id = v.holding_id";
    const tbl = (x, w, t, cols, rows, cx, hot) => {
      let s = `<text x="${x}" y="40" class="t-b">${t}</text><rect class="bx" x="${x}" y="50" width="${w}" height="${36 + rows.length * 24}" rx="8"/>`;
      cols.forEach((c, i) => s += `<text x="${x + cx[i]}" y="70" class="t-s t-b">${c}</text>`);
      rows.forEach((r, j) => { if (hot && hot(r, j)) s += `<rect x="${x + 4}" y="${82 + j * 24}" width="${w - 8}" height="22" rx="4" style="fill:var(${hot(r, j)});opacity:.22"/>`; r.forEach((v, i) => s += `<text x="${x + cx[i]}" y="${98 + j * 24}" class="${i === 0 ? "t-mono t-b" : v === "NULL" ? "t-mono" : ""}" ${v === "NULL" ? 'style="fill:var(--bad);font-weight:700"' : ""}>${esc(v)}</text>`); });
      return s;
    };
    let b = "";
    b += tbl(10, 220, L.name, L.cols, L.rows, [10, 80], (r) => mode === "inner" && r[0] === "H21" ? "--bad" : mode === "left" && r[0] === "H21" ? "--warn" : null);
    b += tbl(260, 190, R.name, R.cols, R.rows, [10, 90], (r) => mode === "fanout" && r[0] === "H01" ? "--warn" : null);
    b += tbl(490, 300, "RESULT · " + RES.length + " rows", resCols, RES, [10, 80, mode === "fanout" ? 160 : 230], (r) => mode === "fanout" && r[0] === "H01" ? "--bad" : r[2] === "NULL" ? "--warn" : null);
    b += `<path class="flow" d="M 452 110 L 486 110"/>`;
    b += `<text x="10" y="196" class="t-mono">${esc(sql)}</text>`;
    const msg = mode === "inner" ? ["INNER JOIN keeps only rows that match on both sides.", "H21 has no Q3 valuation yet, so it silently disappears from the result."]
      : mode === "left" ? ["LEFT JOIN keeps every row of the left table.", "H21 stays, with NULL fair value: unknown, not zero. Now you can see the gap."]
        : ["Fan-out: H01 has two analysts, so its valuation appears twice.", "SUM(fair_value) = 56,060 instead of 32,410. Same grain error as Module 2."];
    b += `<rect class="${mode === "fanout" ? "bx-bad" : mode === "left" ? "bx-ok" : "bx-warn"}" x="10" y="210" width="780" height="54" rx="10"/>`;
    b += `<text x="26" y="232" class="t-b">${esc(msg[0])}</text><text x="26" y="252">${esc(msg[1])}</text>`;
    return svg(800, 274, b, mode === "inner" ? "Inner join of holdings and Q3 valuations drops the holding with no valuation" : mode === "left" ? "Left join keeps the holding with no valuation and shows NULL" : "Joining valuations to a deal team table with two analysts per holding duplicates the valuation");
  };
  D.joins.modes = [["inner", "INNER JOIN"], ["left", "LEFT JOIN"], ["fanout", "Fan-out trap"]];
  D.joins.def = "inner";

  D.apimcp = (mode = "mcp") => {
    const H = ["Internal AI assistant", "Claude", "Cortex Agents"], S = ["Snowflake", "ERP (ledger)", "SharePoint", "Email"];
    let b = "";
    if (mode === "api") {
      b += `<text x="10" y="24" class="t-s">WITHOUT A STANDARD · every harness needs its own integration with every system's API</text>`;
      H.forEach((h, i) => { S.forEach((s, j) => b += `<path class="flow-bad" style="opacity:.75" d="M 220 ${76 + i * 80} C 400 ${76 + i * 80}, 400 ${66 + j * 62}, 570 ${66 + j * 62}"/>`); });
      H.forEach((h, i) => b += box(20, 52 + i * 80, 200, 48, h, "harness", "bx"));
      S.forEach((s, j) => b += box(570, 44 + j * 62, 210, 44, s, "its own API", "bx-soft"));
      b += box(290, 286, 220, 40, "3 × 4 = 12 custom integrations", "each built and secured separately", "bx-bad");
    } else {
      b += `<text x="10" y="24" class="t-s">WITH MCP · each system publishes one MCP server; any MCP-compatible harness can use it</text>`;
      H.forEach((h, i) => { b += box(20, 52 + i * 80, 170, 48, h, "MCP client inside", "bx"); b += `<path class="flow" d="M 190 ${76 + i * 80} L 300 176"/>`; });
      b += `<rect class="bx-a" x="300" y="56" width="70" height="240" rx="12"/><text x="335" y="170" text-anchor="middle" class="t-b t-on">MCP</text><text x="335" y="188" text-anchor="middle" class="t-s" style="fill:var(--diag-on)">standard</text>`;
      S.forEach((s, j) => { const yy = 44 + j * 62; b += `<path class="flow" d="M 370 176 L 430 ${yy + 22}"/>`; b += box(430, yy, 150, 44, "MCP server", s, "bx-soft"); b += `<path class="ln-b" d="M 580 ${yy + 22} L 620 ${yy + 22}"/>`; b += box(620, yy, 160, 44, s + " API", "the real door", "bx"); });
      b += box(250, 300, 300, 34, "3 + 4 = 7 connections, one way to add tools", "", "bx-ok");
    }
    return svg(800, 344, b, mode === "api" ? "Without MCP, three harnesses each need a custom integration with four system APIs: twelve integrations" : "With MCP, harnesses connect through one standard to MCP servers, each of which wraps a system's API");
  };
  D.apimcp.modes = [["api", "Without MCP"], ["mcp", "With MCP"]];
  D.apimcp.def = "api";

  window.DIAGRAMS = D;
})();
