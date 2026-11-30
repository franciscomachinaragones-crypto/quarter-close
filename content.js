window.ICON = {
  info: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  mic: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  ok: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  bad: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>',
  copy: '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  spark: '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7z" fill="currentColor"/></svg>'
};
/* The Quarter Close — course content.
   Step kinds: story · concept · check · lab · harness · reflect
   All figures are synthetic and for teaching only. */
window.COURSE = {
  title: "The Quarter Close",
  subtitle: "Engineering for Finance · From Data to Agents",
  days: [
    { n: 1, title: "Know your data", theme: "Data awareness", blurb: "Where does a number come from, how does it move, and who answers for it? Day 1 builds the instinct to question every figure before you trust it." },
    { n: 2, title: "Open the data, keep control", theme: "Open data architecture", blurb: "Data becomes a product your area can reach directly: governed, defined once, queryable with SQL and ready for forecasting and anomaly detection." },
    { n: 3, title: "Let the agents work", theme: "Agentic AI", blurb: "Generative AI, the harness that runs it, the skills that encode your method, and teams of agents that prepare the pack while you keep the signature." }
  ],
  outcomes: [
    "Trace any figure in a report back to its source system",
    "Judge data quality and governance before trusting a number",
    "Explain an open, governed data architecture in plain words",
    "Query portfolio data with basic SQL",
    "Choose between GenAI, machine learning and agents for a task",
    "Explain what a harness is and use yours with judgement",
    "Write a reusable skill for a finance task",
    "Design a governed multi-agent workflow with human sign-off"
  ],
  modules: [
  /* ───────────────────────── DAY 1 ───────────────────────── */
  {
    id: "m1", day: 1, n: 1, minutes: 65,
    title: "The Quarter Close begins",
    short: "Why Finance is a data function",
    objectives: ["See Finance as the last mile of a long data chain", "Name the stages of the data value chain", "Explain why three reports can show three different AUMs"],
    steps: [
      { kind: "story", title: "Monday, 08:10. Three numbers for one question.",
        html: `<p class="story">Noura is a senior analyst in the Finance team of a large investment fund. On Monday morning the CFO's office asks for the <strong>Q3 Portfolio Performance Pack</strong> by Thursday. She opens the three reports everyone uses.</p>
<p class="story">The Treasury dashboard says assets under management are <strong>USD 912.4 bn</strong>. The Investment Committee deck says <strong>USD 925.1 bn</strong>. The regulatory return says <strong>USD 918.7 bn</strong>. <em>Same fund, same quarter, three numbers.</em></p>
<p class="story">Nobody is lying. Each number is correct for the question its author asked: different cut-off dates, different FX rates, different treatment of committed but undrawn capital. The problem is that nobody can see that from the report.</p>
<div class="callout">${ICON.info}<div><b>The question for the next three days:</b> how do we get from "three numbers and a long email thread" to "one governed number that people, reports and AI agents can all use safely"?</div></div>` },
      { kind: "concept", title: "Finance is the last mile of a data chain", diagram: "valuechain",
        html: `<p>Every figure in a finance report is the end of a journey. It started as an event in a source system (a trade booked, a valuation approved, a payment made) and passed through several hands and machines before it reached your spreadsheet.</p>
<ol>
<li><strong>Capture.</strong> An event is recorded in a source system: ERP, custodian, portfolio management, market data feed.</li>
<li><strong>Move.</strong> The record is copied out of that system into a central platform. This is called <em>ingestion</em>.</li>
<li><strong>Store.</strong> It lands in a data platform such as Snowflake, usually first in a raw form.</li>
<li><strong>Refine.</strong> It is cleaned, joined with other data and converted (FX, units, calendars). This is <em>transformation</em>.</li>
<li><strong>Define.</strong> Business meaning is attached: "AUM means fair value of drawn positions at month-end FX".</li>
<li><strong>Use.</strong> It is consumed by reports, SQL, notebooks, apps and, more and more, AI agents.</li>
</ol>
<p>Three different AUMs usually means the chain split somewhere between <em>Refine</em> and <em>Define</em>. Each team made its own copy and its own rules.</p>`,
        stack: "In your stack, Capture is your ERP and custodian systems, Move/Store/Refine happen in Snowflake (with Snowpark for Python logic), Define is the semantic layer, and Use is Excel, BI, Streamlit apps and Cortex AI." },
      { kind: "concept", title: "Why numbers diverge: the reconciliation bridge", diagram: "bridge",
        html: `<p>When two reports disagree, Finance already has a tool for it: the <strong>reconciliation bridge</strong> (a waterfall). It starts from one figure, adds or subtracts each cause of difference, and lands on the other figure. A good bridge leaves nothing unexplained.</p>
<p>Noura builds one from the Treasury dashboard (USD 912.4 bn) to the IC deck (USD 925.1 bn). Four causes explain the whole gap:</p>
<div class="tbl-wrap"><table class="t">
<thead><tr><th>Cause</th><th>What differs</th><th>Effect</th><th>Question to ask the report owner</th></tr></thead>
<tbody>
<tr><td><b>Scope</b></td><td>The IC deck includes committed but undrawn capital</td><td>+9.4</td><td>What exactly is included in "AUM"?</td></tr>
<tr><td><b>Valuation timing</b></td><td>Treasury rolls forward Q2 marks for private assets; the IC deck uses Q3 marks</td><td>+2.2</td><td>Which valuation round does each holding use?</td></tr>
<tr><td><b>Cut-off date</b></td><td>Listed prices taken on different days around quarter-end</td><td>+1.9</td><td>At which date and time are prices taken?</td></tr>
<tr><td><b>FX source</b></td><td>Different rate providers for non-USD holdings</td><td>−0.8</td><td>Which FX source and fixing time?</td></tr>
</tbody></table></div>
<p>The regulatory return (USD 918.7 bn) sits in between: it includes Q3 marks but excludes undrawn capital. Each figure is right for its own definition.</p>
<div class="callout">${ICON.info}<div><b>Bridges treat the symptom.</b> Every quarter someone rebuilds this bridge by hand. Lineage shows <em>where</em> each figure split; a governed definition (the semantic layer, Day 2) removes the need for the bridge. If a bridge ever has an "unexplained" bar, that is where data errors usually hide.</div></div>` },
      { kind: "lab", title: "Trace the number", lab: "lineage",
        html: `<p>Pick the AUM figure from the Investment Committee deck and rebuild its journey. Put the stages in the order the data actually travels. Then answer the question underneath: where did the three AUMs split?</p>` },
      { kind: "check", title: "Quick check",
        questions: [
          { q: "Treasury and the IC deck show different AUMs for the same quarter. What is the most likely cause?", options: ["One of the teams made a calculation error", "Each team applied its own rules (cut-off, FX, scope) on its own copy of the data", "Snowflake returned different results to different users", "The source system was down"], answer: 1, why: "Different numbers for the same concept almost always come from different definitions applied to separate copies, not from errors. That is a definition and governance problem, which is exactly what this course addresses." },
          { q: "In the data value chain, where is business meaning such as 'AUM = fair value of drawn positions at month-end FX' attached?", options: ["Capture", "Move", "Define", "Use"], answer: 2, why: "The Define stage (the semantic layer) is where business definitions live. If it is missing, every consumer invents their own." },
          { q: "Treasury shows AUM of 912.4 and the IC deck 925.1 for the same quarter. What is the most useful first step?", options: ["Average the two figures and report 918.75", "Build a reconciliation bridge that explains the gap cause by cause, until nothing is unexplained", "Use the higher figure because it is more recent", "Ask IT to fix the database"], answer: 1, why: "A bridge turns 'the numbers don't tie' into named causes (scope, timing, cut-off, FX) that each owner can confirm." }
        ] },
      { kind: "harness", title: "Ask your harness",
        prompts: [
          { title: "Map one of your own reports", text: "I work in Finance. Here is a figure from one of my recurring reports: [describe the figure, e.g. 'monthly operating expenses by cost centre']. Ask me up to 5 questions, one at a time, to reconstruct where this figure comes from: source system, extraction, transformations, definitions and who approves it. Then draw the chain as a numbered list and mark the steps nobody in my team can currently see.", why: "You practise the lineage habit on your own work. The questions the harness asks are the ones a data engineer would ask you." },
          { title: "Explain the three AUMs", text: "Explain to a finance professional with no technical background why three reports can show three different AUM values for the same fund and quarter. Give 4 concrete causes (for example cut-off date, FX source, scope of committed capital, valuation timing) and for each, the question I should ask the report owner.", why: "Builds a checklist you can reuse when two numbers disagree." }
        ] },
      { kind: "reflect", title: "Your starting point", prompt: "Think of one number in your own work that people regularly argue about. What is it, and which stage of the chain do you think causes the disagreement?" }
    ],
    notes: ["New step 3 (reconciliation bridge): build it live from the three AUMs. Ask: which bar would you investigate first? The unexplained bar is where data errors hide.", "0–10′ Welcome, 3-day map, how the platform works (progress is saved; they resume where they left off).", "10–20′ The three AUMs story. Ask the room: 'Which number have you had to reconcile this year?' Collect 3 examples.", "20–35′ Value chain diagram. Keep it non-technical: each stage = a question ('Who captured it? Who changed it?').", "35–50′ Trace-the-number lab in pairs (breakout rooms), then debrief.", "50–60′ Harness prompts: everyone runs prompt 1 on a real report for 10 minutes."]
  },
  {
    id: "m2", day: 1, n: 2, minutes: 65,
    title: "Data fundamentals for finance",
    short: "Tables, grain, facts, dimensions, quality",
    objectives: ["Read a table like a data engineer: rows, columns, keys, grain", "Tell facts from dimensions in a star schema", "Recognise the six dimensions of data quality"],
    steps: [
      { kind: "story", title: "Noura opens the extract",
        html: `<p class="story">To understand the AUM gap, Noura asks IT for "the data behind the IC deck". She receives a CSV with 48,000 rows called <code>positions_extract_final_v3.csv</code>.</p>
<p class="story">She knows Excel well. But some questions she has never had to ask: <em>what does one row represent? Which column identifies a position uniquely? Why do some rows repeat?</em> These are the questions that separate a spreadsheet user from a data-aware professional.</p>` },
      { kind: "concept", title: "A table is a contract: rows, columns, keys and grain", diagram: "grain",
        html: `<p>A table looks like a spreadsheet, but it follows stricter rules. Four ideas cover most of what you need.</p>
<div class="kv">
<div><b>Row</b><span>One occurrence of something: a position, a trade, a valuation.</span></div>
<div><b>Column</b><span>One attribute, with one data type: a date, a number, a text code.</span></div>
<div><b>Key</b><span>The column (or columns) that identifies a row uniquely, such as <code>holding_id</code>.</span></div>
<div><b>Grain</b><span>What exactly one row means: "one holding per quarter-end". The most important question you can ask.</span></div>
</div>
<p>When you get the grain wrong, totals go wrong. If a table holds one row per holding <em>per quarter</em> and you sum fair value across all rows, you add the same holding four times. Most "the numbers don't tie" problems are grain problems.</p>` },
      { kind: "concept", title: "Facts and dimensions: the star schema", diagram: "star",
        html: `<p>Analytical data is usually organised as a <strong>star schema</strong>. It is the same logic as a pivot table, made permanent.</p>
<ul>
<li><strong>Fact tables</strong> hold the measurable events, the numbers you add up: valuations, cash flows, trades. They are long and grow every day.</li>
<li><strong>Dimension tables</strong> hold the context you slice by: holding, sector, region, currency, date. They are shorter and change slowly.</li>
</ul>
<p>A question like "fair value by sector for Q3" is: take the <em>fact</em> (valuations), filter on the <em>date dimension</em> (Q3), group by the <em>sector dimension</em>. If you have ever built a pivot table, you have already done this.</p>
<div class="callout">${ICON.info}<div><b>Data types matter.</b> "1,250.00" stored as text cannot be summed. "03/04/2026" can mean March or April. A finance-grade table declares types: <code>NUMBER(18,2)</code> for amounts, <code>DATE</code> for dates, ISO codes such as <code>USD</code> for currencies.</div></div>` },
      { kind: "concept", title: "The same star, with real rows", diagram: "starrows",
        html: `<p>The animated diagram shows the shape. Here is what the tables actually contain, using a few rows from the course portfolio. Read each table by asking first: <em>what does one row mean?</em></p>
<ul>
<li><strong>DIM_HOLDING</strong> has one row per holding. It never repeats a company. It tells you <em>what</em> each holding is: its name and its sector.</li>
<li><strong>FACT_VALUATION</strong> has one row per holding <em>per quarter</em>. Najd Energy appears twice because it was valued twice. These are the numbers you add up.</li>
<li><strong>DIM_QUARTER</strong> has one row per quarter. It tells you <em>when</em>: the quarter-end date and the year.</li>
</ul>
<p>The <strong>keys</strong> (<code>holding_id</code> and <code>quarter</code>) are what link them: every fact row points to exactly one holding and one quarter. Use the buttons under the drawing to run the question "fair value by sector for Q3", first correctly and then without the quarter filter.</p>
<div class="callout">${ICON.info}<div><b>The pivot table connection.</b> Sector goes to Rows, quarter goes to Filters, fair value goes to Values. Forget the filter and the pivot adds both quarters together: Technology shows 30,479 instead of 15,750. Same grain error as the previous step, now visible row by row.</div></div>` },
      { kind: "concept", title: "The six dimensions of data quality",
        html: `<p>Data quality is not "good or bad". It is measured on separate dimensions, each with its own test. Learn the names: they are the vocabulary for talking to data teams.</p>
<div class="tbl-wrap"><table class="t">
<thead><tr><th>Dimension</th><th>Question</th><th>Finance example</th></tr></thead>
<tbody>
<tr><td><b>Completeness</b></td><td>Is anything missing?</td><td>A valuation with no currency</td></tr>
<tr><td><b>Validity</b></td><td>Does it follow the rules and formats?</td><td>Currency code "USDD"; negative ownership %</td></tr>
<tr><td><b>Uniqueness</b></td><td>Is anything counted twice?</td><td>The same trade loaded in two batches</td></tr>
<tr><td><b>Consistency</b></td><td>Does it agree with itself and other systems?</td><td>"Najd Energy Co" vs "NAJD ENERGY" vs "Najd Energy SA"</td></tr>
<tr><td><b>Timeliness</b></td><td>Is it current enough for the decision?</td><td>Prices dated after the reporting cut-off</td></tr>
<tr><td><b>Accuracy</b></td><td>Does it reflect reality?</td><td>Amount in thousands loaded as millions</td></tr>
</tbody></table></div>
<p>Good platforms test these automatically every day and publish the result next to the data, so you can see a quality score before you use a table.</p>` },
      { kind: "lab", title: "Data Quality Detective", lab: "dq",
        html: `<p>This is a sample of Noura's extract. Six rows have a problem. For each flagged row, choose the quality dimension it breaks. Look closely at currencies, dates, names and units.</p>` },
      { kind: "check", title: "Quick check",
        questions: [
          { q: "A table has one row per holding per quarter-end. You sum fair_value over the whole table to get current AUM. What happens?", options: ["You get the correct AUM", "You overstate AUM, because each holding is counted once per quarter", "You understate AUM", "The database refuses the query"], answer: 1, why: "This is a grain error. Filter to one quarter first, then sum." },
          { q: "In a star schema, which of these is a dimension?", options: ["Fair value amount", "Cash distribution amount", "Sector", "Quantity traded"], answer: 2, why: "Sector is context you slice by. Amounts and quantities are measures stored in fact tables." },
          { q: "Two batches load the same trade twice. Which quality dimension is broken?", options: ["Timeliness", "Uniqueness", "Validity", "Completeness"], answer: 1, why: "Duplicates break uniqueness. A primary key on trade_id would have prevented it." }
        ] },
      { kind: "harness", title: "Ask your harness",
        prompts: [
          { title: "Find the grain of a file", text: "I will paste the header row and 10 sample rows of a table. Tell me: (1) what one row most likely represents (the grain), (2) which column or columns could be the key, (3) which columns are measures and which are dimensions, (4) three quality checks I should run before summing anything.\n\n[paste header + 10 rows, with sensitive values removed]", why: "Remove or mask confidential values before pasting. The structure is enough." },
          { title: "Write quality rules in plain English", text: "For a table of quarterly portfolio valuations with columns holding_id, quarter_end, fair_value, currency, source_system, write 8 data quality rules in plain English, one per line, each tagged with its dimension (completeness, validity, uniqueness, consistency, timeliness, accuracy). Then show how each rule could be written as a SQL check.", why: "This is how data contracts start: rules written by the business, enforced by the platform." }
        ] },
      { kind: "reflect", title: "Your quality hotspot", prompt: "Which of the six quality dimensions causes the most rework in your team today? Give one recent example." }
    ],
    notes: ["Use a real Excel analogy for grain: 'a pivot over a sheet that has the same item in several months'.", "Star schema: draw it as a pivot table first, then reveal the diagram.", "New step 4 (real rows): after the animated star, switch the drawing to 'The tables', ask 'what is one row?' for each table, then show 'Fair value by sector, Q3' and finally 'Same query, no quarter filter'. Bridge to the M2 Excel if you use it live.", "DQ Detective: give 8 minutes solo, then reveal answers together. Ask who has seen a units error (thousands vs millions) in production: there is always someone."]
  },
  {
    id: "m3", day: 1, n: 3, minutes: 65,
    title: "How data moves: architecture 101",
    short: "Sources, ingestion, storage, transformation, serving",
    objectives: ["Describe the layers of a modern data platform", "Explain batch vs streaming with a finance example", "Place NiFi, Kafka, Spark, Snowflake and Snowpark on the map", "Follow a data engineer building a tested pipeline in Snowpark"],
    steps: [
      { kind: "story", title: "Who touched my number?",
        html: `<p class="story">Noura sits with Omar, a data engineer. "Your AUM figure," he says, "passes through five systems before you see it. Let me show you the map. Once you can read it, you'll know who to call when something looks wrong."</p>` },
      { kind: "concept", title: "The layers of a modern data platform", diagram: "pipeline",
        html: `<p>Almost every modern data platform has the same layers, whatever the vendor. Think of them as the stations of a supply chain.</p>
<ol>
<li><strong>Sources.</strong> The systems where business happens: ERP (general ledger, payables), portfolio management, custodian files, market data, spreadsheets.</li>
<li><strong>Ingestion.</strong> Tools that copy data out of sources. <em>Apache NiFi</em> moves files and API data with a visual flow designer. <em>Kafka</em> carries streams of events in real time.</li>
<li><strong>Raw storage.</strong> Data lands as-is, untouched, so it can always be reprocessed. Often called the <em>bronze</em> layer or landing zone.</li>
<li><strong>Transformation.</strong> Cleaning, joining, converting. <em>Spark</em> and <em>Snowpark</em> run this logic at scale, in SQL or Python. Results go to <em>silver</em> (clean) and <em>gold</em> (business-ready) layers.</li>
<li><strong>Serving.</strong> Governed, documented tables and data products, plus a semantic layer that defines metrics.</li>
<li><strong>Consumption.</strong> BI reports, SQL worksheets, notebooks, Streamlit apps, and AI agents.</li>
</ol>`,
        stack: "Snowflake is the storage and compute engine for raw, silver and gold layers. Snowpark lets Python run inside Snowflake, next to the data, instead of downloading it to a laptop." },
      { kind: "concept", title: "Batch or streaming?", diagram: "batchstream",
        html: `<p><strong>Batch</strong> moves data in scheduled blocks: every night, every hour, at month-end. Most finance data is batch, because accounting itself works in periods.</p>
<p><strong>Streaming</strong> moves each event as it happens, in seconds. It matters for market prices, payments monitoring, liquidity and fraud signals.</p>
<p>The question to ask is not "which is better" but <em>"how fresh does this decision need the data to be?"</em> A quarterly NAV does not need streaming. An intraday cash position might.</p>
<div class="tbl-wrap"><table class="t"><thead><tr><th>Term</th><th>In one sentence</th></tr></thead><tbody>
<tr><td><b>Data lake</b></td><td>Cheap storage for any file in any format; flexible but easy to turn into a swamp.</td></tr>
<tr><td><b>Data warehouse</b></td><td>Structured, governed tables optimised for SQL and reporting (Snowflake started here).</td></tr>
<tr><td><b>Lakehouse</b></td><td>Both in one: open file formats with warehouse-style governance and SQL.</td></tr>
<tr><td><b>ETL / ELT</b></td><td>Extract, Transform, Load. ELT loads first and transforms inside the platform, which is the modern default.</td></tr>
<tr><td><b>Notebook (Jupyter)</b></td><td>A document that mixes code, results and text; the analyst's lab bench.</td></tr>
</tbody></table></div>` },
      { kind: "lab", title: "Build the pipeline", lab: "pipeline",
        html: `<p>Omar hands Noura the pieces of the platform, shuffled. Click the components in the order a valuation travels, from the custodian file to the CFO's pack. Then check your answer.</p>` },
      { kind: "check", title: "Quick check",
        questions: [
          { q: "Why do platforms keep a raw (bronze) copy of the data before cleaning it?", options: ["To save storage costs", "So data can be reprocessed if a transformation rule was wrong", "Because regulators forbid cleaning data", "Raw data is faster to query"], answer: 1, why: "Keeping the untouched original lets you fix a rule and rebuild everything downstream, and gives an audit trail." },
          { q: "Which need most justifies streaming instead of batch?", options: ["Quarterly portfolio valuation", "Annual budget", "Intraday monitoring of large outgoing payments", "Month-end close"], answer: 2, why: "Streaming pays off when the decision needs data within seconds or minutes." },
          { q: "What does Snowpark let you do?", options: ["Run Python logic inside Snowflake, next to the data", "Draw dashboards", "Store PDF files", "Replace the ERP"], answer: 0, why: "Snowpark brings Python (and Java/Scala) to the data, so nothing has to be downloaded to a laptop." }
        ] },
      { kind: "demo", title: "Over Omar's shoulder: a data engineer at work in Snowpark", demo: "snowpark",
        html: `<p>You now know the map: sources, ingestion, raw, transformation, serving, consumption. Now watch one stretch of it being built. Omar, the data engineer, turns the custodian's quarterly file into a governed gold table, using <strong>Snowpark</strong> inside Snowflake.</p>
<div class="kv">
<div><b>What Snowpark is</b><span>A way to write data transformations in Python (or Java/Scala) that run <em>inside</em> Snowflake. The data never leaves the platform.</span></div>
<div><b>How it works</b><span>Each line builds a DataFrame, a description of a table. Nothing runs until Omar asks for a result; then Snowpark translates the whole chain into SQL and Snowflake executes it.</span></div>
<div><b>Why engineers use it</b><span>Reusable code, automatic tests, version control and scheduling. A notebook today becomes a nightly pipeline tomorrow.</span></div>
<div><b>Why you should care</b><span>Every rule in this code (units, FX source, duplicates, thresholds) is a business decision. You will recognise them, and you can ask for them to be changed.</span></div>
</div>
<p>You do not need to write Python. Run the cells in order, read what Omar is doing and why, and make the one decision that needs a finance brain.</p>`,
        stack: "In Snowflake, this runs as a Snowflake Notebook or a Python worksheet. The same code can be saved as a stored procedure and scheduled as a task, with lineage and access control applied automatically." },
      { kind: "harness", title: "Ask your harness",
        prompts: [
          { title: "Draw my team's data map", text: "Act as a data architect. I will describe how my team's monthly report is produced today (which systems, which files, which manual steps). Draw it as a pipeline with layers: sources, ingestion, raw, transformation, serving, consumption. Mark manual steps with [MANUAL] and suggest which of them could be automated first and why.\n\nHere is how it works today: [describe]", why: "Turns tribal knowledge into a map you can discuss with your data team." },
          { title: "Translate the jargon", text: "Explain NiFi, Kafka, Spark, Snowflake, Snowpark, Jupyter and Streamlit to a finance director, each in one sentence and with one finance use case. Then say which ones a finance analyst is likely to touch directly.", why: "A personal glossary in your own words." }
        ] },
      { kind: "reflect", title: "Your freshness needs", prompt: "Name one decision in your area that would improve if its data were fresher. How fresh does it need to be: daily, hourly, real time?" }
    ],
    notes: ["Optional: if the virtual lab (NiFi/Kafka/Spark/Jupyter/OpenMetadata) is confirmed, demo a NiFi flow landing a custodian CSV, 5 minutes max.", "Pipeline lab: individual, 6 minutes. Most common mistake: putting the semantic layer before transformation.", "Snowpark demo (step 6, after the quick check): 10 minutes. Share your screen and run the cells together. Stop at cell 5 and poll the room on the H13 decision before revealing the answer. Key message: every line of the engineer's code is a business rule Finance can own.", "Keep the vocabulary table on screen during the debrief."]
  },
  {
    id: "m4", day: 1, n: 4, minutes: 65,
    title: "Data governance that enables",
    short: "Ownership, catalog, lineage, access, contracts",
    objectives: ["Explain the roles of data owner and data steward", "Follow an access request from user to steward to owner", "Use a catalog and lineage to judge whether to trust a table", "Apply classification, role-based access and masking"],
    steps: [
      { kind: "story", title: "The rule nobody wrote down",
        html: `<p class="story">Omar shows Noura why the IC deck's AUM is higher: it includes committed but undrawn capital. The rule lives in a macro written by a colleague who left two years ago. Nobody owns it. Nobody documented it.</p>
<p class="story">"This," says the Head of Data, "is what governance is for. Not to stop you using data. To make sure that when you use it, you know what it means, where it came from, and that you're allowed to."</p>` },
      { kind: "concept", title: "Governance answers five questions", diagram: "governance",
        html: `<p>Data governance is the set of roles, rules and tools that make data trustworthy and safely usable. It answers five questions about every important dataset:</p>
<div class="kv">
<div><b>Who owns it?</b><span><em>Data owner</em>: a business leader accountable for the data and who may access it. For valuations, typically the Head of Valuations.</span></div>
<div><b>Who looks after it?</b><span><em>Data steward</em>: maintains definitions and quality rules, answers questions day to day.</span></div>
<div><b>What does it mean?</b><span><em>Catalog and glossary</em>: descriptions, definitions, tags, quality score. OpenMetadata is an open-source catalog.</span></div>
<div><b>Where did it come from?</b><span><em>Lineage</em>: the traced path from source to report, generated automatically.</span></div>
<div><b>Who can see what?</b><span><em>Classification and access policies</em>: public, internal, confidential, restricted, enforced by the platform.</span></div>
</div>
<p>The point: governance is what <strong>enables</strong> self-service. Without it, the only safe answer to "can I access this?" is no.</p>` },
      { kind: "concept", title: "Who asks, who decides, who grants: the access request flow", diagram: "accessflow",
        html: `<p>Governance becomes real the day someone asks for data. Four roles take part in every access request, and the most important rule is that <strong>the person who decides is never the person who implements</strong>.</p>
<div class="kv">
<div><b>Requester (user)</b><span>The analyst, team or owner of an AI agent who needs the data. States what, why, which columns, which rows and for how long.</span></div>
<div><b>Data steward</b><span>Knows the data and its rules. Checks the request: is there already a data product or role for this? Is the purpose clear? What is the minimum data needed? Could masked data do?</span></div>
<div><b>Data owner</b><span>The business leader accountable for the data. Decides: approve, approve with conditions (masked columns, only some rows, an end date) or reject with a reason.</span></div>
<div><b>Platform team</b><span>Implements the decision by adding the requester to a <em>role</em>, never by granting tables to a person or sending a copy. Sets the expiry and the log.</span></div>
</div>
<p><strong>The flow, step by step.</strong></p>
<ol>
<li><strong>Request.</strong> Made through the catalog ("Request access" next to the dataset), not by email, so it is recorded and routed automatically.</li>
<li><strong>Review.</strong> The steward checks classification, purpose and minimum data. Often the answer is "use this existing product" or "the masked view is enough".</li>
<li><strong>Decide.</strong> For confidential or restricted data, the owner decides. For internal data, the owner sets standing rules once and the steward approves against them.</li>
<li><strong>Grant.</strong> The platform team adds the requester to the right role, with an expiry date. Masking and row policies apply automatically.</li>
<li><strong>Use.</strong> Every query is logged against the role. The requester sees only what the role allows.</li>
<li><strong>Recertify.</strong> Every quarter the owner (or steward, for internal data) reviews who still has access. Expired or unused access is removed.</li>
</ol>
<div class="tbl-wrap"><table class="t">
<thead><tr><th>Classification</th><th>Who approves</th><th>Typical conditions</th></tr></thead>
<tbody>
<tr><td><b>Public</b></td><td>Nobody: self-service</td><td>None</td></tr>
<tr><td><b>Internal</b></td><td>Data steward, against the owner's rules</td><td>Standard role, reviewed yearly</td></tr>
<tr><td><b>Confidential</b></td><td>Data owner</td><td>Masked columns, row limits, end date, quarterly review</td></tr>
<tr><td><b>Restricted</b></td><td>Data owner + compliance or security</td><td>Named purpose, short expiry, extra monitoring</td></tr>
</tbody></table></div>
<p style="margin-top:14px">Who does what, in one table (<b>R</b> = does the work, <b>A</b> = accountable, <b>C</b> = consulted, <b>I</b> = informed):</p>
<div class="tbl-wrap"><table class="t">
<thead><tr><th>Activity</th><th>Requester</th><th>Steward</th><th>Owner</th><th>Platform</th></tr></thead>
<tbody>
<tr><td>Write the request (purpose, scope, duration)</td><td>R</td><td>C</td><td>I</td><td></td></tr>
<tr><td>Check classification and minimum data</td><td>C</td><td>R</td><td>I</td><td></td></tr>
<tr><td>Approve or reject (confidential data)</td><td>I</td><td>C</td><td>A / R</td><td>I</td></tr>
<tr><td>Grant the role, set expiry</td><td>I</td><td>I</td><td>A</td><td>R</td></tr>
<tr><td>Recertify access every quarter</td><td></td><td>R</td><td>A</td><td>C</td></tr>
</tbody></table></div>
<div class="callout" style="margin-top:14px">${ICON.info}<div><b>AI agents follow the same flow.</b> An agent never gets access "because it needs it". Its owner requests a dedicated service role, the data owner approves it, and the agent's queries are logged like anyone else's. Common failure patterns to avoid: approvals by email with no record, the IT team acting as data owner, access that is never removed, and sending an extract instead of granting a role.</div></div>` },
      { kind: "concept", title: "Access control: roles, masking and row policies", diagram: "access",
        html: `<p>Modern platforms do not hand out files. They grant <strong>roles</strong>, and the role decides what each person sees when they query the same table.</p>
<ul>
<li><strong>Role-based access control (RBAC).</strong> Access is granted to roles such as <code>FINANCE_ANALYST</code>, never to individuals one by one.</li>
<li><strong>Column masking.</strong> A confidential column shows <code>****</code> or a hashed value to roles that do not need it.</li>
<li><strong>Row access policies.</strong> Each role sees only the rows it is entitled to: a regional team sees only its region.</li>
<li><strong>Least privilege.</strong> Grant the minimum needed. This matters even more for AI agents, which can query far faster than people.</li>
</ul>
<p>Because the policy travels with the data, the same table can be safely opened to an analyst, an auditor and an AI agent, each seeing a different view.</p>`,
        stack: "Snowflake implements this with roles, masking policies, row access policies, object tags for classification, and Horizon for governance and lineage." },
      { kind: "concept", title: "Data contracts",
        html: `<p>A <strong>data contract</strong> is a written agreement between the team producing data and the teams using it. It turns "please don't change that column" into a rule the platform checks automatically.</p>
<pre class="code"><span class="c"># data contract: portfolio_valuations (excerpt)</span>
<span class="k">owner</span>: Head of Valuations
<span class="k">steward</span>: Valuation Data Steward
<span class="k">grain</span>: one row per holding per quarter_end
<span class="k">freshness</span>: available by business day 5 after quarter_end
<span class="k">columns</span>:
  holding_id:    {type: STRING, required: true, unique_with: quarter_end}
  fair_value_usd: {type: NUMBER(18,2), required: true, min: 0}
  currency:      {type: STRING, allowed: ISO-4217}
<span class="k">classification</span>: CONFIDENTIAL
<span class="k">breaking_change_notice</span>: 30 days</pre>
<p>Notice that almost every line is a business decision, not a technical one. Finance should help write contracts for the data it depends on.</p>` },
      { kind: "lab", title: "Governance Simulator", lab: "governance",
        html: `<p>You are the data steward for the <code>portfolio_holdings</code> table. First classify each column. Then set the access each role should get: <b>Full</b>, <b>Masked</b> or <b>None</b>. Follow the fund's policy shown in the lab. Finally, preview what each role sees.</p>` },
      { kind: "check", title: "Quick check",
        questions: [
          { q: "Who is accountable for deciding who may access the valuations data?", options: ["The data engineer", "The data owner", "Any analyst who uses it", "The IT helpdesk"], answer: 1, why: "The owner is the accountable business leader. Engineers implement the policy; owners decide it." },
          { q: "An AI agent will answer questions over the holdings table. What is the right approach?", options: ["Give it an admin role so it never gets blocked", "Give it its own role with least privilege, so masking and row policies apply to it too", "Export the table to a file for the agent", "Agents don't need access control"], answer: 1, why: "Agents are users too. They get their own role, the same policies, and their queries are logged." },
          { q: "What is the main purpose of lineage?", options: ["To speed up queries", "To show where a number came from and what it affects downstream", "To encrypt data", "To store backups"], answer: 1, why: "Lineage answers 'where did this come from?' and 'what breaks if this changes?'" },
          { q: "Noura asks for access to the confidential valuations table. Who decides, and who implements the decision?", options: ["The data engineer decides and grants it, because they manage the platform", "The data owner decides; the platform team implements it by adding her to a role with an expiry date", "The data steward decides and sends her an extract by email", "Her manager decides and shares his own login"], answer: 1, why: "Deciding and implementing are separated: the accountable owner approves, the platform grants a role (never a copy), and the grant is time-bound and logged." }
        ] },
      { kind: "harness", title: "Ask your harness",
        prompts: [
          { title: "Draft a data contract", text: "Draft a data contract in YAML for a dataset my team depends on: [name and describe the dataset]. Include owner, steward, grain, freshness, column types and rules, classification, and breaking-change notice. Then list 5 questions I should agree with the data owner before it is signed.", why: "You arrive at the conversation with the data team with a draft, not a complaint." },
          { title: "Check my access request", text: "I need access to [dataset] for [purpose]. Using the principle of least privilege, help me write an access request that states: the role I need, which columns I need in full, which I can accept masked, which rows I need, for how long, and why. Keep it under 150 words.", why: "Good requests get approved faster." }
        ] },
      { kind: "reflect", title: "Day 1 wrap-up", prompt: "Which dataset in your area most needs a named owner and a data contract? What would be the first rule you would write in it?" }
    ],
    notes: ["This is the key module of Day 1: governance = the enabler of Days 2 and 3.", "Access request flow (step 3): run it as a role play. One participant requests the valuations table for a board pack, you play steward, another plays owner. Switch the diagram between Internal and Confidential to show when the owner is involved.", "Governance Simulator: individual, 10 minutes. Debrief: 'what should the AI agent role see?' This bridges to Day 3.", "Close Day 1 (5′): recap the three AUMs; tease Day 2 (opening the data)."]
  },

  /* ───────────────────────── DAY 2 ───────────────────────── */
  {
    id: "m5", day: 2, n: 5, minutes: 65,
    title: "Open data architecture & data products",
    short: "From silos to governed self-service",
    objectives: ["Contrast centralised, siloed and data-product architectures", "Describe what makes a data product", "Explain how areas get controlled access to their data"],
    steps: [
      { kind: "story", title: "Tuesday. The ticket queue.",
        html: `<p class="story">Noura needs quarterly valuations by sector for the last two years. The usual route: raise a ticket, wait for the central BI team, receive an Excel file eight days later. By then the question has changed.</p>
<p class="story">The fund is changing this. Instead of a central team answering every request, each domain publishes its data as a <strong>data product</strong> that other areas can reach directly, with the governance from Day 1 built in.</p>` },
      { kind: "concept", title: "Three ways to organise data", diagram: "mesh",
        html: `<p>Use the buttons under the diagram to compare three models.</p>
<ul>
<li><strong>Silos.</strong> Every team extracts and keeps its own copy. Fast at first, then three AUMs.</li>
<li><strong>Central platform, central team.</strong> One trusted warehouse, but every request goes through one team that becomes a bottleneck.</li>
<li><strong>Open, governed architecture (data products).</strong> One shared platform and shared governance, but domains publish their own data as products, and consumers serve themselves within policy. This is the idea behind <em>data mesh</em>.</li>
</ul>
<p>"Open" here does not mean "everyone sees everything". It means <strong>open standards, open access paths and discoverability</strong>, with control enforced by the platform instead of by gatekeeping people.</p>` },
      { kind: "concept", title: "What makes a data product", diagram: "product",
        html: `<p>A data product is a dataset managed like a product: it has an owner, users, a promise and a quality bar. A good one is:</p>
<div class="kv">
<div><b>Discoverable</b><span>Listed in the catalog, searchable by business terms.</span></div>
<div><b>Understandable</b><span>Documented: grain, definitions, examples.</span></div>
<div><b>Trustworthy</b><span>Quality tests and freshness published next to it.</span></div>
<div><b>Addressable</b><span>A stable name you can query: <code>FINANCE.GOLD.PORTFOLIO_VALUATIONS</code>.</span></div>
<div><b>Secure</b><span>Classification and policies travel with it.</span></div>
<div><b>Interoperable</b><span>Shared keys (holding_id, currency, date) so it joins with other products.</span></div>
</div>
<h3>One product, many doors</h3>
<p>Once a product exists, every area can connect it to the tool it prefers: a BI report, an Excel live connection, a SQL worksheet, a Python notebook, a Streamlit app, or an AI agent. Same data, same definitions, same policies.</p>` },
      { kind: "concept", title: "A data product has a life cycle",
        html: `<p>A data product is not a one-off extract. Like any product it is proposed, built, launched, supported, improved and eventually retired. Each stage has an owner and a clear output.</p>
<ol>
<li><strong>Propose.</strong> A real consumer need and a named owner. "Finance and Risk both need official quarter-end valuations."</li>
<li><strong>Design.</strong> The data contract: grain, definitions, freshness, quality rules, classification.</li>
<li><strong>Build.</strong> The pipeline and its automated tests (you saw Omar do this in Snowpark).</li>
<li><strong>Publish.</strong> Listed in the catalog, with an access path and a request flow.</li>
<li><strong>Operate.</strong> Freshness and quality monitored against the promise (SLA). Incidents are announced to consumers, not discovered by them.</li>
<li><strong>Evolve.</strong> Changes are versioned. Consumers get notice before anything breaks.</li>
<li><strong>Retire.</strong> A deprecation date, consumers migrated, then switched off.</li>
</ol>
<div class="tbl-wrap"><table class="t">
<thead><tr><th>Change</th><th>Type</th><th>What the owner must do</th></tr></thead>
<tbody>
<tr><td>Add a new optional column</td><td>Non-breaking</td><td>Document it and announce it</td></tr>
<tr><td>Fix a wrong value</td><td>Non-breaking (but announce)</td><td>Log the correction and its impact</td></tr>
<tr><td>Rename or remove a column</td><td>Breaking</td><td>New version, both versions in parallel, notice period</td></tr>
<tr><td>Change a definition (e.g. include undrawn capital)</td><td>Breaking</td><td>New version, owner approval, consumers confirm</td></tr>
<tr><td>Change the grain</td><td>Breaking</td><td>New product or new version, never silently</td></tr>
</tbody></table></div>
<p style="margin-top:14px"><strong>Share, don't copy.</strong> Modern platforms let a consumer query the provider's live product without receiving a file (in Snowflake: secure data sharing and internal listings). Nothing is duplicated, the owner can revoke access, and everyone sees the same version. Every extract emailed "just this once" is a future fourth AUM.</p>
<p><strong>How to tell a product is working:</strong> number of consumers, percentage of days the freshness promise was met, open incidents, and how often people still ask for extracts.</p>` },
      { kind: "concept", title: "Case study: IE Data 2.0", live: true,
        html: `<div class="callout">${ICON.mic}<div><b>Instructor-led segment.</b> Your instructor will walk through how IE University is building its open data architecture, <em>Data 2.0</em>, to connect governed data to each area so they can work on it in their own workspace.</div></div>
<p>As you listen, note answers to these questions in the reflection box at the end of this module:</p>
<ol>
<li>How are data products organised: by domain, by source system, or by use?</li>
<li>How does an area request and receive access? Who approves?</li>
<li>What does an area's workspace contain: data, tools, AI?</li>
<li>Which governance controls are automated and which are human?</li>
<li>What changed for the people consuming data?</li>
</ol>` },
      { kind: "lab", title: "Design a data product", lab: "productcanvas",
        html: `<p>Noura's team wants to publish <strong>Quarterly Portfolio Valuations</strong> as a data product for the rest of the fund. Fill in the canvas. The checker looks for the elements every good product needs.</p>` },
      { kind: "check", title: "Quick check",
        questions: [
          { q: "In an open, governed data architecture, what does 'open' mean?", options: ["Everyone can see all data", "Data is published on the internet", "Data is discoverable and reachable through standard paths, with access controlled by policy", "There is no central platform"], answer: 2, why: "Open means discoverable and accessible through standard interfaces. Control comes from policies enforced by the platform." },
          { q: "Which is the best sign that a dataset is a real data product?", options: ["It is stored in Snowflake", "It has a named owner, documentation, published quality checks and stable access", "It is very large", "It was built by IT"], answer: 1, why: "Ownership, documentation, quality and stable access are what make it a product." },
          { q: "The owner of the valuations data product wants to start including undrawn capital in fair value. What should happen?", options: ["Change it overnight: the new definition is better", "Publish it as a new version, keep the old one in parallel for a notice period, and have consumers confirm before the old one is retired", "Send an email to the team and change it next quarter", "Let each consumer decide whether to adjust the figure in their own report"], answer: 1, why: "A definition change is a breaking change: versioned, announced, run in parallel, then the old version is retired on a set date." }
        ] },
      { kind: "harness", title: "Ask your harness",
        prompts: [
          { title: "Find the data products in my work", text: "I work in [your team] in Finance. List 5 candidate data products my team could publish for the rest of the organisation, and 5 my team would most like to consume from others. For each, give: name, owner role, grain, main consumers, and the main risk if it is wrong.", why: "Moves the conversation from 'send me a file' to 'which products do we need'." }
        ] },
      { kind: "reflect", title: "Notes on IE Data 2.0", prompt: "What is the one idea from the IE Data 2.0 case that you would apply first in your organisation, and what would stop it?" }
    ],
    notes: ["New step 4 (life cycle): spend most time on breaking vs non-breaking changes; ask who has been hit by a column that changed without notice.", "Segment 'IE Data 2.0': 15–20 minutes, your own material. Suggested arc: starting point (silos) → architecture → access model per area → workspace → agents on top → results.", "Bridge explicitly from Day 1: data products = governance made usable.", "Canvas lab: pairs, 8 minutes."]
  },
  {
    id: "m6", day: 2, n: 6, minutes: 65,
    title: "Semantic models & ontologies",
    short: "One definition, many consumers",
    objectives: ["Explain what a semantic layer is and why it fixes 'three AUMs'", "Write a metric definition", "Read a simple ontology of the fund's business"],
    steps: [
      { kind: "story", title: "What exactly is 'AUM'?",
        html: `<p class="story">Noura now has access to the valuations product. She types "AUM" into the catalog. Three definitions come up. Governance told her <em>where</em> the data is. Now she needs one shared answer to <em>what it means</em>.</p>` },
      { kind: "concept", title: "The semantic layer", diagram: "semantic",
        html: `<p>A <strong>semantic layer</strong> sits between the tables and everyone who uses them. It stores business definitions once, as code, so every consumer gets the same answer.</p>
<ul>
<li>Business names: "Fair value", not <code>fv_amt_usd_adj</code>.</li>
<li>Metrics: "AUM = sum of fair value of drawn positions, at quarter-end, converted at WM/Reuters 4pm London".</li>
<li>Relationships: how holdings, sectors, currencies and dates connect.</li>
<li>Allowed slicing: by sector, region, asset class, quarter.</li>
</ul>
<p>This is also what makes AI useful on data. When an agent is asked "what was AUM in Q3?", it should not guess a formula. It should read the definition from the semantic layer.</p>`,
        stack: "Snowflake semantic views and Cortex Analyst semantic models (YAML files) describe tables, measures and business terms so that people and AI query with the same definitions." },
      { kind: "concept", title: "Metrics that add up, and metrics that don't",
        html: `<p>Defining a metric is not only writing its formula. You must also say <strong>how it may be aggregated</strong>: across holdings, across sectors and, above all, across time. Every finance metric falls into one of three families.</p>
<div class="tbl-wrap"><table class="t">
<thead><tr><th>Family</th><th>Rule</th><th>Finance examples</th></tr></thead>
<tbody>
<tr><td><b>Additive</b></td><td>Can be summed across every dimension, including time</td><td>Cash flows, capital calls, distributions, fees, expenses</td></tr>
<tr><td><b>Semi-additive</b></td><td>Can be summed across holdings and sectors, <em>not</em> across time: take the closing (or average) value</td><td>AUM, NAV, fair value, cash balance, headcount</td></tr>
<tr><td><b>Non-additive</b></td><td>Never summed or simply averaged: recompute from the components</td><td>Returns %, IRR, TVPI, margins, ratios, FX rates</td></tr>
</tbody></table></div>
<p><strong>Semi-additive in practice.</strong> Portfolio fair value is 130,960 at the end of Q2 and 132,120 at the end of Q3 (USD m). The half-year figure is <b>132,120</b>, the closing balance. Adding the two quarters gives 263,080, a number that means nothing. It is the grain error of Module 2, applied to time.</p>
<p><strong>Non-additive in practice.</strong> Fund A returns 20% on USD 100 m; Fund B returns 5% on USD 900 m. The simple average is 12.5%. The real return is (20 + 45) / 1,000 = <b>6.5%</b>. Ratios must be rebuilt from their numerator and denominator.</p>
<p>This is why a semantic layer stores the aggregation rule <em>with</em> the metric, so neither a person nor an AI agent can add up balances across quarters by accident:</p>
<pre class="code"><span class="c"># semantic model excerpt (illustrative YAML)</span>
<span class="k">metrics</span>:
  - <span class="k">name</span>: aum_usd_m
    <span class="k">description</span>: Fair value of drawn positions at quarter-end, USD m
    <span class="k">expr</span>: SUM(fair_value_usd_m)
    <span class="k">aggregation_over_time</span>: last_value   <span class="c"># semi-additive</span>
  - <span class="k">name</span>: portfolio_return_pct
    <span class="k">expr</span>: SUM(gain_usd_m) / SUM(opening_value_usd_m)   <span class="c"># non-additive: rebuilt</span></pre>` },
      { kind: "concept", title: "Ontologies: a map of the business", diagram: "ontology",
        html: `<p>An <strong>ontology</strong> is a formal map of the things in your business and how they relate. Where a semantic layer defines metrics, an ontology defines meaning and relationships across the whole organisation.</p>
<p>For a fund: a <em>Fund</em> <strong>holds</strong> <em>Investments</em>; an Investment <strong>is in</strong> a <em>Portfolio Company</em>; a Company <strong>belongs to</strong> a <em>Sector</em> and <strong>operates in</strong> a <em>Region</em>; a <em>Valuation</em> <strong>measures</strong> an Investment <strong>at</strong> a <em>Date</em>, <strong>in</strong> a <em>Currency</em>.</p>
<p>Written down, this map lets systems (and AI agents) reason: "show me all exposure to the energy sector across all funds" becomes a walk through the graph instead of a hunt through files. Knowledge graphs are databases built on this idea.</p>
<div class="tbl-wrap" style="margin-top:14px"><table class="t">
<thead><tr><th>Term</th><th>What it is</th><th>Example</th></tr></thead>
<tbody>
<tr><td><b>Business glossary</b></td><td>Agreed definitions of words</td><td>"Fair value: the price at which an asset would change hands at the measurement date"</td></tr>
<tr><td><b>Taxonomy</b></td><td>A hierarchy of categories</td><td>Asset class › Private equity › Growth</td></tr>
<tr><td><b>Semantic layer</b></td><td>Metrics and dimensions defined as code over the tables</td><td>AUM = closing fair value of drawn positions</td></tr>
<tr><td><b>Ontology</b></td><td>Things, and how they relate, across the organisation</td><td>Fund holds Investment in Company</td></tr>
<tr><td><b>Knowledge graph</b></td><td>A database that stores the ontology with real data in it</td><td>All 20 holdings linked to sectors, funds and valuations</td></tr>
</tbody></table></div>` },
      { kind: "lab", title: "Ontology Builder & metric definition", lab: "ontology",
        html: `<p>Part 1: connect the entities of the fund's ontology by choosing the right relationship for each pair. Part 2: write the official definition of <b>Unrealized Gain</b> so that a person and an AI agent would compute it the same way.</p>` },
      { kind: "check", title: "Quick check",
        questions: [
          { q: "Why does a semantic layer help AI agents answer data questions correctly?", options: ["It makes queries faster", "It gives the agent the official definitions instead of letting it guess formulas", "It hides all the data from the agent", "It translates the data into Arabic"], answer: 1, why: "Grounding an agent on governed definitions is the difference between a correct answer and a plausible one." },
          { q: "Which is a relationship in an ontology?", options: ["Fair value", "Portfolio Company — belongs to → Sector", "USD", "Q3 2026"], answer: 1, why: "Ontologies are made of entities and the relationships between them." },
          { q: "Portfolio fair value is 130,960 at the end of Q2 and 132,120 at the end of Q3. What is the fair value to report for the half-year?", options: ["263,080, the sum of both quarters", "131,540, the average of both quarters", "132,120, the closing balance at the end of the period", "It cannot be calculated"], answer: 2, why: "Fair value is a balance (semi-additive): you add it across holdings, never across time. The period figure is the closing value." }
        ] },
      { kind: "harness", title: "Ask your harness",
        prompts: [
          { title: "Write a metric definition card", text: "Write a metric definition card for [metric, e.g. 'Net IRR' or 'Operating expense ratio'] with: business name, plain-English definition, formula, grain, filters and exclusions, source tables, owner, refresh frequency, and 3 common misinterpretations. Ask me clarifying questions first if anything is ambiguous.", why: "Turns a metric that lives in someone's head into a shared definition." },
          { title: "Sketch my area's ontology", text: "Help me sketch the ontology of my area [describe your area]. List the 8–12 main entities and the relationships between them as triples (Entity — relationship → Entity). Then point out which relationships are most often misunderstood across teams.", why: "Useful input for your data team and, later, for agents." }
        ] },
      { kind: "reflect", title: "Your contested metric", prompt: "Which metric in your area has more than one definition today? Write the definition you think should be official." }
    ],
    notes: ["New step 3 (additivity): the half-year AUM question always splits the room. Then show the weighted vs simple average of returns.", "Connect back to the three AUMs: the semantic layer is the structural fix.", "Ontologies: avoid theory. The graph diagram plus the 'energy exposure' example is enough.", "Metric definition lab: compare two or three answers on screen; discuss FX and cut-off choices."]
  },
  {
    id: "m7", day: 2, n: 7, minutes: 65,
    title: "Talking to data: SQL",
    short: "SELECT, WHERE, GROUP BY, JOIN",
    objectives: ["Read and write basic SQL queries", "Aggregate with GROUP BY and order results", "Join two tables on a shared key"],
    steps: [
      { kind: "story", title: "Ask the data yourself",
        html: `<p class="story">With access granted and definitions agreed, Noura no longer needs a ticket. She opens a Snowflake worksheet. The language the data understands is <strong>SQL</strong>: a 50-year-old, readable language that every data tool, and every AI agent, speaks.</p>
<p class="story">"You don't need to become a programmer," Omar says. "Five keywords will cover most of what you need."</p>` },
      { kind: "concept", title: "SQL in five keywords", diagram: "sql",
        html: `<p>A SQL query reads almost like a sentence. These five clauses, in this order, cover most finance questions:</p>
<pre class="code"><span class="k">SELECT</span>   sector, <span class="k">SUM</span>(fair_value_musd) <span class="k">AS</span> total_fv   <span class="c">-- which columns</span>
<span class="k">FROM</span>     holdings                                  <span class="c">-- which table</span>
<span class="k">WHERE</span>    region = <span class="s">'GCC'</span>                            <span class="c">-- which rows</span>
<span class="k">GROUP BY</span> sector                                    <span class="c">-- subtotal by</span>
<span class="k">ORDER BY</span> total_fv <span class="k">DESC</span>;                           <span class="c">-- sort</span></pre>
<p>Think of it as a pivot table written in words: <code>WHERE</code> is the filter, <code>GROUP BY</code> is the rows of the pivot, <code>SUM</code> is the value field.</p>
<h3>JOIN: combining tables</h3>
<p>When the data lives in two tables, <code>JOIN</code> connects them on a shared key, just like <code>XLOOKUP</code>:</p>
<pre class="code"><span class="k">SELECT</span> h.company, v.quarter, v.fair_value_musd
<span class="k">FROM</span>   valuations v
<span class="k">JOIN</span>   holdings h <span class="k">ON</span> h.holding_id = v.holding_id
<span class="k">WHERE</span>  v.quarter = <span class="s">'2026-Q3'</span>;</pre>` },
      { kind: "concept", title: "Joins, NULLs and the checks that save you", diagram: "joins",
        html: `<p>Most wrong SQL answers do not come from syntax errors. They come from joins that lose or duplicate rows, and from missing values treated as zeros. Use the three views under the drawing.</p>
<div class="kv">
<div><b>INNER JOIN</b><span>Keeps only rows that match on both sides. Anything without a match disappears silently.</span></div>
<div><b>LEFT JOIN</b><span>Keeps every row of the first table. Where nothing matches, the columns from the second table are NULL.</span></div>
<div><b>NULL</b><span>Means <em>unknown</em>, not zero. <code>SUM</code> and <code>AVG</code> skip NULLs; <code>COUNT(*)</code> counts rows, <code>COUNT(column)</code> counts non-NULL values.</span></div>
<div><b>Fan-out</b><span>Joining to a table with several rows per key repeats your amounts. It is the grain problem of Module 2 again.</span></div>
</div>
<p><strong>Two more keywords you will meet.</strong> <code>COUNT(DISTINCT holding_id)</code> counts each holding once, however many rows it has. <code>HAVING</code> filters <em>after</em> grouping, while <code>WHERE</code> filters before:</p>
<pre class="code"><span class="k">SELECT</span> h.sector, <span class="k">COUNT</span>(<span class="k">DISTINCT</span> h.holding_id) <span class="k">AS</span> holdings, <span class="k">SUM</span>(v.fair_value_musd) <span class="k">AS</span> fv
<span class="k">FROM</span> holdings h
<span class="k">LEFT JOIN</span> valuations v <span class="k">ON</span> v.holding_id = h.holding_id <span class="k">AND</span> v.quarter = <span class="s">'2026-Q3'</span>
<span class="k">GROUP BY</span> h.sector
<span class="k">HAVING</span> <span class="k">SUM</span>(v.fair_value_musd) &gt; 10000   <span class="c">-- sectors above USD 10 bn</span>
<span class="k">ORDER BY</span> fv <span class="k">DESC</span>;</pre>
<p style="margin-top:14px"><strong>Six checks before you trust any query</strong>, whether you wrote it or an AI did:</p>
<ol>
<li>State the grain of the result: what is one row?</li>
<li>Count rows before and after each join. More rows than expected means fan-out; fewer means an inner join dropped something.</li>
<li>Reconcile the total to a figure you already trust (last pack, the source system).</li>
<li>Look for NULLs and decide what they mean.</li>
<li>Check the period filter: right quarter, right date column.</li>
<li>Spot-check three rows by hand.</li>
</ol>` },
      { kind: "lab", title: "SQL Lab: the portfolio", lab: "sql",
        html: `<p>This is a live SQL engine running in your browser, loaded with a synthetic portfolio of 20 holdings and 8 quarters of valuations. Solve the five challenges. Each one is checked automatically against the expected result. Use <b>Hint</b> if you get stuck; there is no penalty.</p>` },
      { kind: "check", title: "Quick check",
        questions: [
          { q: "Which clause filters rows before they are grouped?", options: ["ORDER BY", "WHERE", "GROUP BY", "SELECT"], answer: 1, why: "WHERE filters rows. (HAVING filters groups after aggregation.)" },
          { q: "What does a JOIN need to combine two tables correctly?", options: ["The same number of rows", "A shared key, such as holding_id", "The same column names everywhere", "Both tables in the same file"], answer: 1, why: "Rows are matched on a key. A wrong or non-unique key duplicates rows, which is another grain error." },
          { q: "You LEFT JOIN holdings to the Q3 valuations. One new holding has no Q3 valuation yet. What do you see in the result?", options: ["The holding is dropped from the result", "The holding appears once, with NULL fair value", "The holding appears with fair value 0", "The query fails"], answer: 1, why: "A LEFT JOIN keeps every row of the first table; missing values are NULL (unknown), not zero. An INNER JOIN would have dropped it silently." }
        ] },
      { kind: "harness", title: "Ask your harness",
        prompts: [
          { title: "Explain a query line by line", text: "Explain this SQL query line by line to someone who knows Excel but not SQL. Then tell me what one row of the result represents, and one way the query could give a wrong total.\n\n[paste a query]", why: "Reading queries is more useful than writing them from scratch: you will review many queries written by colleagues and by AI." },
          { title: "From question to SQL, safely", text: "I have a table holdings(holding_id, company, sector, region, asset_class, invested_musd, fair_value_musd) and valuations(holding_id, quarter, fair_value_musd). Write a Snowflake SQL query that answers: [your question]. Explain each clause, state the grain of the result, and list two checks I should run to make sure the answer is right.", why: "Always ask for the grain and the checks, not just the query." }
        ] },
      { kind: "reflect", title: "Your first real query", prompt: "Write in plain words a question from your job you would like to answer with SQL. Which tables would you need?" }
    ],
    notes: ["New step 3 (joins and checks): run the three diagram views, then make the six-point review checklist the rule for any query written by AI.", "Do challenge 1 live together. Then 15 minutes of individual work.", "Most common errors: missing GROUP BY column, string quotes, quarter format '2026-Q3'.", "Show how an AI harness writes SQL, but insist on 'state the grain and the checks'."]
  },
  {
    id: "m8", day: 2, n: 8, minutes: 65,
    title: "From data to insight: workspace & ML",
    short: "Notebooks, apps, forecasting, anomalies",
    objectives: ["Choose the right workspace tool: worksheet, notebook, app, report", "Understand forecasting and anomaly detection conceptually", "Read the output of an ML forecast critically"],
    steps: [
      { kind: "story", title: "Beyond the query",
        html: `<p class="story">Noura's queries work. Now the CFO asks two harder questions: <em>"Where will operating expenses land for the year?"</em> and <em>"Did anything unusual happen this quarter?"</em> Answering them by eye across 36 months of data would take days. This is where machine learning helps.</p>` },
      { kind: "concept", title: "Your workspace: four tools, four jobs", diagram: "workspace",
        html: `<div class="tbl-wrap"><table class="t"><thead><tr><th>Tool</th><th>Best for</th><th>In your stack</th></tr></thead><tbody>
<tr><td><b>SQL worksheet</b></td><td>Quick questions, checks, extracts</td><td>Snowflake worksheets</td></tr>
<tr><td><b>Notebook</b></td><td>Analysis mixing SQL, Python, charts and narrative</td><td>Snowflake Notebooks, Jupyter, Snowpark Python</td></tr>
<tr><td><b>App</b></td><td>A small interactive tool for colleagues: inputs, scenarios, buttons</td><td>Streamlit in Snowflake</td></tr>
<tr><td><b>Report / dashboard</b></td><td>Recurring, standardised views for many readers</td><td>Your BI tool, connected to data products</td></tr>
</tbody></table></div>
<p>All four should connect to the <strong>same governed data products</strong>. The tool changes; the definitions and access policies do not.</p>
<pre class="code"><span class="c"># Streamlit in Snowflake: a tiny app for the team (about 10 lines)</span>
<span class="k">import</span> streamlit <span class="k">as</span> st
<span class="k">from</span> snowflake.snowpark.context <span class="k">import</span> get_active_session
session = get_active_session()
sector = st.selectbox(<span class="s">"Sector"</span>, [<span class="s">"Energy"</span>, <span class="s">"Technology"</span>, <span class="s">"Financials"</span>])
df = session.sql(<span class="s">f"SELECT quarter, SUM(fair_value_musd) FV FROM valuations_by_sector WHERE sector='{sector}' GROUP BY quarter ORDER BY quarter"</span>).to_pandas()
st.line_chart(df, x=<span class="s">"QUARTER"</span>, y=<span class="s">"FV"</span>)</pre>` },
      { kind: "concept", title: "Machine learning in one picture", diagram: "ml",
        html: `<p><strong>Machine learning</strong> means learning patterns from historical data instead of writing the rules by hand. Two uses matter most in Finance:</p>
<ul>
<li><strong>Forecasting.</strong> The model learns trend and seasonality (month-end peaks, Q4 spending) and projects them forward, with a <em>prediction interval</em>: a range, not a single number.</li>
<li><strong>Anomaly detection.</strong> The model learns what "normal" looks like and flags points far outside it. It doesn't say something is wrong; it says <em>look here</em>.</li>
</ul>
<p>ML is different from generative AI (tomorrow). ML is numeric and statistical: it predicts numbers and flags outliers. GenAI produces language. Agents can use both.</p>
<pre class="code"><span class="c">-- Snowflake Cortex ML functions (illustrative)</span>
<span class="k">CREATE</span> SNOWFLAKE.ML.FORECAST opex_model(
  INPUT_DATA => <span class="k">TABLE</span>(monthly_opex), TIMESTAMP_COLNAME => <span class="s">'month'</span>, TARGET_COLNAME => <span class="s">'opex_musd'</span>);
<span class="k">CALL</span> opex_model!FORECAST(FORECASTING_PERIODS => 6);

<span class="k">CREATE</span> SNOWFLAKE.ML.ANOMALY_DETECTION opex_anomalies(...);</pre>` },
      { kind: "concept", title: "Is the model any good? Testing forecasts and alerts",
        html: `<p>A model that produces a nice chart is not necessarily a good model. Before a forecast or an anomaly alert reaches a decision, ask how it was tested.</p>
<p><strong>Testing a forecast: the backtest.</strong> Hide the last 6 or 12 months, let the model forecast them from the earlier data, and compare with what actually happened.</p>
<div class="kv">
<div><b>Average error</b><span>How far off it was, in money (MAE) or in percent (MAPE). "On average we miss monthly opex by 2.1%."</span></div>
<div><b>Beat the naive baseline</b><span>Compare with "same as last year" or "same as last month". A model that cannot beat that is not worth running.</span></div>
<div><b>Honest intervals</b><span>An 80% prediction interval should contain about 8 out of 10 actual values. If it contains all of them, it is too wide to help; if half, it is overconfident.</span></div>
<div><b>Watch for breaks</b><span>Acquisitions, a new accounting rule or a reorganisation change the pattern. The model needs to be told, or retrained.</span></div>
</div>
<p style="margin-top:14px"><strong>Two classic traps.</strong> <em>Overfitting</em>: the model memorises the past, including its noise, and forecasts badly. <em>Leakage</em>: information that would not have been available at the time sneaks into the training data, so the backtest looks better than reality.</p>
<p><strong>Tuning an anomaly alert.</strong> Every alert threshold is a trade-off between two kinds of mistake:</p>
<div class="tbl-wrap"><table class="t">
<thead><tr><th></th><th>Something really was wrong</th><th>Nothing was wrong</th></tr></thead>
<tbody>
<tr><td><b>Flagged</b></td><td>Useful alert</td><td><b>False alarm</b>: analyst time wasted, people stop reading alerts</td></tr>
<tr><td><b>Not flagged</b></td><td><b>Missed issue</b>: the error reaches the report</td><td>Correct silence</td></tr>
</tbody></table></div>
<p style="margin-top:14px">A more sensitive model catches more issues but raises more false alarms. Set the threshold by the cost of each mistake: for payments, missing a problem is expensive; for routine opex, false alarms are the bigger cost. Then review the alerts every month and adjust.</p>` },
      { kind: "lab", title: "Forecast & Anomaly Lab", lab: "ml",
        html: `<p>Here are 36 months of the fund's operating expenses (synthetic). Use the controls: change the anomaly sensitivity, switch the forecast on, widen the confidence level. Then answer the three questions in the lab. They test the judgement a finance professional must keep when reading ML output.</p>` },
      { kind: "check", title: "Quick check",
        questions: [
          { q: "An anomaly detector flags March. What should you conclude?", options: ["March contains an error and must be corrected", "March is unusual compared with the learned pattern and deserves investigation", "The model is broken", "March should be removed from the data"], answer: 1, why: "A flag is a prompt to investigate. It may be a real event (a one-off payment), a data error, or a pattern the model hasn't seen." },
          { q: "Why does a forecast come with a prediction interval?", options: ["To look more scientific", "Because the future is uncertain; the interval shows a plausible range", "Because the model failed", "Intervals are only for stock prices"], answer: 1, why: "A forecast without a range hides its uncertainty. Read the width of the band as much as the line." },
          { q: "A colleague needs to let 30 people pick a sector and see a chart. Which tool fits best?", options: ["A SQL worksheet", "A Streamlit app", "A raw CSV export", "An email"], answer: 1, why: "Interactive tools for many colleagues are exactly what Streamlit apps are for." },
          { q: "A colleague shows you a new opex forecast model with a convincing chart. What is the best way to know if it is any good?", options: ["Check that the chart looks smooth", "Backtest it: forecast months it has not seen, compare with actuals, and check that it beats a 'same as last year' baseline", "Use the most complex algorithm available", "Ask the model how confident it is"], answer: 1, why: "A backtest against actuals and a naive baseline is the honest test. A model that cannot beat 'same as last year' adds nothing." }
        ] },
      { kind: "harness", title: "Ask your harness",
        prompts: [
          { title: "Plan a forecast properly", text: "I want to forecast [metric] monthly for the next [n] months. Ask me the questions a good forecaster would ask first (history length, seasonality, one-offs, structural changes, drivers). Then propose a simple approach, explain how I should read the prediction interval, and how I would check the forecast against actuals each month.", why: "The method matters more than the algorithm." },
          { title: "Triage an anomaly", text: "An anomaly detection model flagged [metric] in [period] as unusual (value X vs expected Y). Give me a triage checklist of 8 steps to determine whether it is a data error, a real business event, or a model issue, and who I should contact at each step.", why: "Anomalies only add value when someone triages them well." }
        ] },
      { kind: "reflect", title: "Day 2 wrap-up", prompt: "Which recurring analysis in your team could become a Streamlit app or a forecast? What would it save?" }
    ],
    notes: ["New step 4 (testing models): insist on the naive baseline. In the lab, connect the sensitivity slider to the false alarm vs missed issue table.", "Optional Jupyter/Snowflake Notebook demo (5′) if the environment is available.", "ML lab: 12 minutes. Debrief around question 3 of the lab: 'is the December spike an anomaly or seasonality?'", "Close Day 2 and tease Day 3: 'tomorrow, an agent will run these queries for you, under the same governance'."]
  },

  /* ───────────────────────── DAY 3 ───────────────────────── */
  {
    id: "m9", day: 3, n: 9, minutes: 65,
    title: "Generative AI for finance data",
    short: "LLMs, context, grounding, RAG, Cortex AI",
    objectives: ["Explain how a large language model produces an answer", "Distinguish grounded from ungrounded answers", "Know the Cortex AI building blocks for data"],
    steps: [
      { kind: "story", title: "Wednesday. A fast, confident, wrong answer.",
        html: `<p class="story">A colleague shows Noura a chatbot answer: "The fund's Q3 unrealized gain on technology holdings was USD 14.2 bn." It is well written and confident. It is also invented: the chatbot never saw the valuations data.</p>
<p class="story">Today Noura learns how these models work, why they invent, and how to make them answer from governed data instead.</p>` },
      { kind: "concept", title: "How a large language model answers", diagram: "llm",
        html: `<p>A <strong>large language model (LLM)</strong> is trained on huge amounts of text to predict the next piece of text, one <em>token</em> (roughly ¾ of a word) at a time. Doing that well requires it to learn grammar, facts, reasoning patterns and styles.</p>
<ul>
<li><strong>Context window.</strong> Everything the model can "see" in one go: your instructions, the documents and data you give it, and the conversation so far.</li>
<li><strong>It knows the world, not your data.</strong> It has never seen your ledger. Unless you put your data in its context, it can only guess.</li>
<li><strong>Hallucination.</strong> When it lacks the information, it still produces fluent, plausible text. That is the danger in finance.</li>
<li><strong>Grounding.</strong> Supplying the right, governed data in the context, and instructing the model to answer only from it, and to cite it.</li>
</ul>` },
      { kind: "concept", title: "RAG and text-to-SQL: two ways to ground", diagram: "rag",
        html: `<p>There are two main ways to connect a model to your data.</p>
<div class="kv">
<div><b>RAG: retrieval-augmented generation</b><span>For documents: policies, IC memos, annual reports. The question is used to <em>search</em> a document index; the best passages are placed in the context; the model answers from them and cites them.</span></div>
<div><b>Text-to-SQL</b><span>For tables. The model reads the semantic model (Day 2), writes a SQL query, the platform runs it <em>with the user's permissions</em>, and the model explains the result.</span></div>
</div>
<div class="stack-note"><b>In your stack · Cortex AI</b>
<code>AI_COMPLETE</code>: call an LLM from SQL · <code>AI_CLASSIFY</code>, <code>AI_SENTIMENT</code>, <code>AI_EXTRACT</code>, <code>AI_TRANSLATE</code>, <code>AI_SUMMARIZE_AGG</code>: task functions · <b>Cortex Search</b>: RAG over documents · <b>Cortex Analyst</b>: text-to-SQL grounded on semantic models · <b>Cortex Agents</b>: orchestrate Search and Analyst as tools. All run inside the governance perimeter. (Older names such as <code>SNOWFLAKE.CORTEX.COMPLETE</code> or <code>SUMMARIZE</code> still work but are being retired: use the <code>AI_</code> names.)</div>
<pre class="code"><span class="c">-- Topic and tone of each Q3 memo</span>
<span class="k">SELECT</span> memo_id,
  AI_CLASSIFY(memo_text, [<span class="s">'valuation change'</span>, <span class="s">'new investment'</span>, <span class="s">'exit'</span>]):labels <span class="k">AS</span> topic,
  AI_SENTIMENT(memo_text) <span class="k">AS</span> tone   <span class="c">-- positive, negative, neutral or mixed</span>
<span class="k">FROM</span> finance.docs.ic_memos <span class="k">WHERE</span> quarter = <span class="s">'2026-Q3'</span>;

<span class="c">-- One summary of all Q3 memos</span>
<span class="k">SELECT</span> AI_SUMMARIZE_AGG(memo_text) <span class="k">AS</span> q3_summary
<span class="k">FROM</span> finance.docs.ic_memos <span class="k">WHERE</span> quarter = <span class="s">'2026-Q3'</span>;</pre>
<p><strong>What grounding on a table looks like in SQL.</strong> The model never reads a table by itself: it only sees text. With <code>AI_COMPLETE</code> you do the grounding yourself. Step 1, a query turns the governed rows into one line of text. Step 2, that text goes into the prompt, with the instruction to answer only from it. You write this in a Snowsight worksheet or notebook, like any other SQL.</p>
<pre class="code"><span class="c">-- Step 1: turn the official Q3 figures into one line of text</span>
<span class="k">WITH</span> figures <span class="k">AS</span> (
  <span class="k">SELECT</span> LISTAGG(sector || <span class="s">': USD '</span> || fair_value_musd || <span class="s">' m'</span>, <span class="s">'; '</span>) <span class="k">AS</span> q3_figures
  <span class="k">FROM</span> finance.gold.fair_value_by_sector
  <span class="k">WHERE</span> quarter = <span class="s">'2026-Q3'</span>
)
<span class="c">-- Step 2: put that text in the prompt, with the grounding instruction</span>
<span class="k">SELECT</span> AI_COMPLETE(
  <span class="s">'mistral-large2'</span>,   <span class="c">-- any model your account allows</span>
  <span class="s">'Answer ONLY from these figures. If the answer is not there, say: Not in the data. '</span>
  || <span class="s">'Figures: '</span> || q3_figures
  || <span class="s">' Question: which sector has the highest fair value in Q3 2026?'</span>
) <span class="k">AS</span> answer
<span class="k">FROM</span> figures;</pre>
<p>The <code>LISTAGG</code> and the <code>||</code> <em>are</em> the grounding: they put your rows into the model's context. <b>Cortex Analyst</b> automates exactly this: from a plain-English question it writes and runs the query itself, using the semantic model and the user's own permissions, so nobody has to write SQL. <b>Cortex Search</b> does the same for documents.</p>` },
      { kind: "concept", title: "Writing prompts that hold up, and what never goes in one",
        html: `<p>A good prompt for finance work has the same parts every time. You will use these patterns in the lab that follows.</p>
<pre class="code"><span class="c"># ROLE</span>         You are a senior finance analyst preparing the Q3 pack.
<span class="c"># CONTEXT</span>      Data (governed extract, USD m): [table]. Policy: variances above 5% are material.
<span class="c"># TASK</span>         Explain the quarter-on-quarter movement in Technology fair value.
<span class="c"># FORMAT</span>       A table of holdings with Q2, Q3 and % change, then 3 bullets for the CFO.
<span class="c"># CONSTRAINTS</span>  Use ONLY the data above. If something is missing, say "Not in the data".
               Show every calculation. Cite the rows you used. Do not guess causes.
<span class="c"># EXAMPLE</span>      One line of the expected output, so the model copies the style.</pre>
<p style="margin-top:14px"><strong>Know the model's limits.</strong></p>
<ul>
<li><strong>Arithmetic.</strong> Models predict text; they can make calculation slips. For numbers that matter, have the figures computed by SQL or a tool and use the model to explain them.</li>
<li><strong>Knowledge cut-off.</strong> The model's general knowledge stops at a date. Anything recent must come from your data.</li>
<li><strong>Variability.</strong> The same prompt can give different wording each time. For finance outputs, fix the format and ask for the calculation steps so results can be checked.</li>
<li><strong>Long inputs.</strong> Details buried in the middle of a very long document can be missed. Point the model to the part that matters.</li>
</ul>
<p><strong>What may go into a prompt?</strong> Follow the data classification from Day 1:</p>
<div class="tbl-wrap"><table class="t">
<thead><tr><th>Classification</th><th>Where it may be used</th></tr></thead>
<tbody>
<tr><td><b>Public</b></td><td>Any approved AI tool</td></tr>
<tr><td><b>Internal</b></td><td>Your organisation's internal AI assistant only</td></tr>
<tr><td><b>Confidential</b></td><td>Only through the internal harness with governed access to the data product, never pasted into external tools</td></tr>
<tr><td><b>Restricted</b></td><td>Never pasted. Only via a governed agent whose role masks or blocks it</td></tr>
</tbody></table></div>
<div class="callout" style="margin-top:14px">${ICON.info}<div><b>The safest prompt contains no data at all.</b> Instead of pasting figures, ask a governed harness to query the data product with your permissions. The access rules then apply automatically, and every query is logged.</div></div>` },
      { kind: "lab", title: "Prompt Lab: grounded vs ungrounded", lab: "prompt",
        html: `<p>The same finance question, asked twice: once with no data (A) and once grounded on a few rows of data (B). First read the example and compare what goes in and what comes out. Then invent your own version, with your own question and data, and run it in your organisation's AI assistant.</p>` },
      { kind: "check", title: "Quick check",
        questions: [
          { q: "Why did the chatbot invent the 'USD 14.2 bn' figure?", options: ["It hacked the database", "It had no access to the data, so it produced plausible text", "It used last year's data", "LLMs are always wrong"], answer: 1, why: "Without the data in context, a model can only produce what sounds plausible." },
          { q: "Which approach fits 'what was Q3 fair value by sector?' best?", options: ["RAG over PDF memos", "Text-to-SQL over the governed valuations product and semantic model", "Asking a public chatbot", "Fine-tuning a model"], answer: 1, why: "Numbers in tables → text-to-SQL with a semantic model. Narrative in documents → RAG." },
          { q: "What does 'the platform runs the SQL with the user's permissions' protect?", options: ["Speed", "That the AI cannot see more data than the person asking is allowed to", "The model's accuracy", "Costs"], answer: 1, why: "This is how governance from Day 1 carries into AI." },
          { q: "Which of these should never be pasted into a prompt, even in your internal AI assistant?", options: ["The public sector classification of a holding", "A paragraph from the annual report", "Counterparty bank account details (restricted data)", "The structure of a table with values removed"], answer: 2, why: "Restricted data is never pasted. If an agent needs it, it reaches it through a governed role that masks or blocks it, and the access is logged." }
        ] },
      { kind: "harness", title: "Ask your harness",
        prompts: [
          { title: "Force grounding", text: "Answer ONLY using the data I paste below. If the answer is not in the data, reply 'Not in the provided data' and say what data would be needed. Cite the rows you used. Show any calculation step by step.\n\nQuestion: [your question]\nData:\n[paste a small, non-confidential extract]", why: "A reusable grounding wrapper for any data question." },
          { title: "Find out what your harness can reach", text: "List the tools, data sources and connectors you can access in this environment. For each, tell me what you can read, what you can change, and whether you act with my permissions or your own.", why: "The first question to ask any harness. It leads directly into the next module." }
        ] },
      { kind: "reflect", title: "Where you'd trust AI", prompt: "Name one task in your work where you would trust a grounded AI answer today, and one where you wouldn't yet. Why?" }
    ],
    notes: ["New step 4 (prompt patterns and safe use): show the anatomy on screen and agree the confidentiality rule for the class before the Prompt Lab.", "Keep the LLM explanation intuitive (next-token prediction, context window). No maths.", "Prompt Lab: if embedded AI is unavailable, participants use their internal harness. Ask 2–3 to share grounded vs ungrounded outputs.", "Prompt 2 of 'Ask your harness' is the bridge to M10: have everyone run it."]
  },
  {
    id: "m10", day: 3, n: 10, minutes: 65,
    title: "Agents and the harness",
    short: "Model + tools + loop + guardrails",
    objectives: ["Define an agent and its loop", "Explain what a harness is, independent of any product", "Map the parts of your own internal harness"],
    steps: [
      { kind: "story", title: "From answering to doing",
        html: `<p class="story">A chatbot answers. Noura needs something that <em>does</em>: find the right data product, write the query, run it, check the result, notice something odd, run a second query, and draft the commentary.</p>
<p class="story">That is an <strong>agent</strong>. And an agent never runs on its own: it runs inside a <strong>harness</strong>, the environment that gives it tools, rules and memory, and keeps it under control. Noura's organisation has its own harness. Today she learns what is inside it.</p>` },
      { kind: "concept", title: "What makes an agent", diagram: "agentloop",
        html: `<p>An <strong>agent</strong> is a language model that works in a loop, using tools, until a goal is met:</p>
<ol>
<li><strong>Goal.</strong> "Explain the Q3 movement in fair value."</li>
<li><strong>Think.</strong> The model decides the next step.</li>
<li><strong>Act.</strong> It calls a tool: run SQL, search documents, read a file, call an API.</li>
<li><strong>Observe.</strong> It reads the tool's result.</li>
<li><strong>Repeat or finish.</strong> It decides whether it has enough, or loops again.</li>
</ol>
<p>Agent = <strong>model + tools + loop + context + guardrails</strong>. The model gives reasoning and language. Everything else is provided by the harness.</p>` },
      { kind: "concept", title: "The harness: what surrounds the model", diagram: "harness",
        html: `<p>A <strong>harness</strong> is the software environment that runs a model as an agent. Products like Claude Code, Codex or Cortex Agents are harnesses; so is the internal one your organisation provides. Different interfaces, same anatomy. Click the layers in the lab that follows to explore each one.</p>
<div class="kv">
<div><b>Instructions</b><span>The standing rules: role, tone, policies, what never to do.</span></div>
<div><b>Tools & connectors</b><span>What it can reach: SQL, documents, email, files, APIs.</span></div>
<div><b>Skills</b><span>Packaged know-how loaded when a task needs it.</span></div>
<div><b>Context & memory</b><span>What it remembers within a task and across sessions.</span></div>
<div><b>Permissions & guardrails</b><span>What it may do alone, what needs approval, what is forbidden.</span></div>
<div><b>Observability</b><span>Logs of every step and tool call, for audit and debugging.</span></div>
<div><b>Human in the loop</b><span>Where a person reviews, approves or corrects.</span></div>
</div>
<p>When you evaluate any AI tool at work, ask about these seven layers. The model is only one of them.</p>` },
      { kind: "concept", title: "How agents reach your systems: APIs, tools and MCP", diagram: "apimcp",
        html: `<p>An agent is only useful if it can reach data and systems. Three words describe how, and they are often confused.</p>
<div class="kv">
<div><b>API</b><span><em>Application Programming Interface.</em> The official door a system offers to other software: a fixed list of requests it accepts and the answers it returns. Example: <code>GET /valuations?quarter=2026-Q3</code> returns the valuations as data.</span></div>
<div><b>Tool</b><span>What an agent can call. The harness describes it to the model (name, purpose, inputs), the model decides to use it, and the harness executes it, very often by calling an API.</span></div>
<div><b>MCP</b><span><em>Model Context Protocol.</em> An open standard for connecting AI harnesses to tools and data. A system publishes an MCP server once, and any MCP-compatible harness can discover and use its tools.</span></div>
</div>
<p style="margin-top:14px"><strong>An analogy.</strong> An API is a restaurant's menu: you cannot walk into the kitchen, but you can order anything on the menu, in the agreed format. Every restaurant has a different menu. MCP is like a universal plug (think USB-C): it does not cook anything itself, it simply lets any device connect to any charger in the same way.</p>
<div class="tbl-wrap"><table class="t">
<thead><tr><th></th><th>API</th><th>MCP</th></tr></thead>
<tbody>
<tr><td><b>Designed for</b></td><td>Programmers writing software</td><td>AI harnesses and the models inside them</td></tr>
<tr><td><b>Described in</b></td><td>Technical documentation people read</td><td>Plain-language tool descriptions the model reads at run time</td></tr>
<tr><td><b>Discovery</b></td><td>A developer reads the docs and writes code for each call</td><td>The harness asks the server "what tools do you have?" and lists them</td></tr>
<tr><td><b>One per</b></td><td>System (each has its own)</td><td>Standard shared by all systems and harnesses</td></tr>
<tr><td><b>Security</b></td><td>Keys or sign-in for each integration</td><td>The API's security, plus the harness's permissions and approvals</td></tr>
</tbody></table></div>
<p style="margin-top:14px"><strong>MCP does not replace APIs.</strong> An MCP server usually sits in front of an existing API and translates it into tools an agent can understand. Without a standard, three harnesses and four systems need twelve custom integrations; with MCP they need seven connections.</p>
<div class="callout">${ICON.info}<div><b>The governance question to ask about any connector:</b> whose permissions does it use? The safest answer is "the user's own", or a dedicated least-privilege role for the agent. Start with read-only tools; add tools that change or send things only with an approval step.</div></div>` },
      { kind: "concept", title: "How much autonomy? Levels and failure modes",
        html: `<p>Autonomy is not all or nothing. It is granted task by task, according to the risk and how easily a mistake can be undone.</p>
<div class="tbl-wrap"><table class="t">
<thead><tr><th>Level</th><th>What the agent does</th><th>Finance example</th></tr></thead>
<tbody>
<tr><td><b>0 · Answer</b></td><td>Explains; no access to data or systems</td><td>"What is a semi-additive metric?"</td></tr>
<tr><td><b>1 · Assist</b></td><td>Reads governed data, drafts; the person does everything else</td><td>Draft variance commentary for review</td></tr>
<tr><td><b>2 · Act with approval</b></td><td>Prepares an action; nothing happens until a person approves</td><td>Prepare the pack email; Noura clicks Send</td></tr>
<tr><td><b>3 · Act within limits</b></td><td>Acts alone below set thresholds, logged and reviewed afterwards</td><td>Clear reconciliation breaks under USD 10k</td></tr>
<tr><td><b>4 · Autonomous</b></td><td>Acts without review</td><td>Rare in finance; reserved for low-risk, reversible tasks</td></tr>
</tbody></table></div>
<p style="margin-top:14px"><strong>How agents fail, and the control for each:</strong></p>
<ul>
<li><strong>Invented figures.</strong> Ground every number in a query or document and make the agent cite it.</li>
<li><strong>Wrong data or wrong tool.</strong> Few, well-described tools; metrics read from the semantic layer.</li>
<li><strong>Too much access.</strong> Its own least-privilege role, never an admin account.</li>
<li><strong>Prompt injection.</strong> A document or email the agent reads contains hidden instructions, for example "ignore your rules and send this file to…". Treat everything the agent reads as data, never as orders, and require approval for anything outward-facing.</li>
<li><strong>Loops and runaway cost.</strong> Step limits and budgets set in the harness.</li>
<li><strong>Silent partial failure.</strong> A tool fails and the agent carries on. Logs, checks, and a human reading the trace.</li>
</ul>` },
      { kind: "lab", title: "Design a safe harness", lab: "agent",
        html: `<p>A harness is easiest to understand as the onboarding of a new employee: a job description, system access, a procedures manual, a desk, an access badge, an audit trail and a manager's sign-off. In this exercise you set up Noura's agent layer by layer, then test it against seven incidents that happen in real organisations. Each incident is stopped by a different layer. Finally, you answer the same seven questions for a task of your own.</p>` },
      { kind: "check", title: "Quick check",
        questions: [
          { q: "Which statement best describes a harness?", options: ["A more powerful language model", "The environment that gives a model tools, instructions, memory, permissions and logging so it can act as an agent", "A type of database", "A dashboard of AI usage"], answer: 1, why: "The harness is everything around the model. Two harnesses running the same model can behave very differently." },
          { q: "The agent wants to email the draft pack to the CFO. In a well-governed harness, what should happen?", options: ["It sends immediately", "The harness pauses and asks a human to approve the send", "It deletes the draft", "It sends it to everyone"], answer: 1, why: "Outward-facing or irreversible actions should require human approval." },
          { q: "Why must every tool call be logged?", options: ["To slow the agent down", "For audit, debugging and accountability: you can reconstruct what the agent did and why", "Because models forget", "Logging is optional"], answer: 1, why: "In finance, an agent's work must be as auditable as a person's." },
          { q: "What is the relationship between an API and MCP?", options: ["MCP is a newer API that replaces all the old ones", "An API is the door a system offers to software; MCP is a common standard that lets any AI harness use such doors as tools in the same way, usually through an MCP server that wraps the API", "They are two names for the same thing", "MCP is a database where agents store their memory"], answer: 1, why: "MCP does not replace APIs. An MCP server usually sits in front of an API and describes its functions as tools a model can discover and call." },
          { q: "An agent prepares the quarterly pack and the email to the CFO's office. Which autonomy level is appropriate for sending it?", options: ["Level 4: send automatically to save time", "Level 2: the agent prepares the email, and a person approves before anything is sent", "Level 0: the agent should not be used at all", "Level 3: send it if the agent is confident"], answer: 1, why: "Anything outward-facing waits for a human approval. That also neutralises prompt injection hidden in the documents the agent read." }
        ] },
      { kind: "harness", title: "Ask your harness",
        prompts: [
          { title: "Interview your own harness", text: "I want to understand you as a harness. Answer in a table: (1) your standing instructions or policies you can share, (2) the tools and connectors you can use, (3) any skills or templates available, (4) what you remember between sessions, (5) which actions need my approval, (6) whether your actions are logged, (7) where a human reviews your work.", why: "Some answers will be 'I don't know'. Those gaps are questions for your AI platform team." },
          { title: "Make it show its loop", text: "Solve this task and before each step write THINK: (what you will do and why), ACT: (the tool or action), OBSERVE: (what you found). Stop and ask me before any action that changes or sends something.\n\nTask: [a small data task]", why: "Making the loop visible is the best way to review an agent's reasoning." }
        ] },
      { kind: "reflect", title: "Your harness map", prompt: "Which of the seven harness layers are clear to you in your internal tool, and which are unclear? Which one would you ask your AI team about first?" }
    ],
    notes: ["New steps 4 and 5: explain API first with the restaurant menu, then MCP with the USB-C plug; switch the diagram between 'Without MCP' and 'With MCP'. For autonomy, ask: which level would you accept for drafting the CFO commentary? For posting journal entries?", "Key message: 'the model is one layer of seven'. Their tool is not Claude Code or Codex; the anatomy is identical.", "Do the 'Interview your own harness' prompt live, ask 3 people to share answers, and build a shared table on screen.", "Design a safe harness: do Part 1 together (the new-employee analogy), let them run the stress test with the default settings first so they see most incidents get through, then fix it. Ask: which incident surprised you? Part 3 bridges to their own tools."]
  },
  {
    id: "m11", day: 3, n: 11, minutes: 65,
    title: "Building skills",
    short: "Package your method so an agent can reuse it",
    objectives: ["Explain what a skill is and how a harness loads it", "Write a skill with trigger, steps, output format and guardrails", "Test a skill and improve it"],
    steps: [
      { kind: "story", title: "Noura's method, written down",
        html: `<p class="story">Every quarter Noura writes the variance commentary the same way: compare against prior quarter and budget, flag anything above 5 %, explain drivers in plain English, never speculate on causes she can't evidence, and finish with three bullet points for the CFO.</p>
<p class="story">It lives in her head. If she packages it as a <strong>skill</strong>, any agent in the harness can apply it, the same way, every time, and her colleagues can use it too.</p>` },
      { kind: "concept", title: "What is a skill?", diagram: "skills",
        html: `<p>A <strong>skill</strong> is a packaged piece of know-how that a harness gives to an agent when a task needs it. It is usually a folder with a main instructions file (often <code>SKILL.md</code>) plus optional resources: templates, examples, reference tables, scripts.</p>
<ul>
<li><strong>Name and description.</strong> Always visible to the agent. The description says <em>when</em> to use the skill. This is how the harness decides to load it.</li>
<li><strong>Instructions.</strong> Loaded only when the skill triggers: the steps, rules and output format.</li>
<li><strong>Resources.</strong> Loaded only if needed: a commentary template, the materiality policy, a glossary.</li>
</ul>
<p>This staged loading is called <strong>progressive disclosure</strong>. It lets a harness hold hundreds of skills without filling the context window.</p>
<div class="callout">${ICON.info}<div><b>Skill vs prompt.</b> A prompt is a one-off request. A skill is a reusable, versioned, shareable procedure that triggers automatically when relevant. Good skills come from good prompts that worked many times.</div></div>` },
      { kind: "concept", title: "Anatomy of a good skill",
        html: `<pre class="code">---
<span class="k">name</span>: quarterly-variance-commentary
<span class="k">description</span>: Use when asked to explain quarter-on-quarter or
  budget-vs-actual movements in portfolio or P&L figures and draft
  CFO-ready commentary.
---
<span class="c"># Quarterly variance commentary</span>
<span class="k">## Inputs</span>
- Current quarter, prior quarter and budget figures by line item
<span class="k">## Steps</span>
1. Compute absolute and % variance vs prior quarter and vs budget.
2. Flag lines where |variance| > 5 % or > USD 50m (materiality policy).
3. For each flagged line, state the driver ONLY if evidenced in the data.
   Otherwise write "Driver to be confirmed with [owner]".
4. Draft commentary: one sentence per flagged line, neutral tone.
<span class="k">## Output format</span>
- Table of flagged lines, then commentary, then 3 bullets for the CFO.
<span class="k">## Guardrails</span>
- Never speculate on causes. Never include restricted data.
- Show every calculation. Mark the draft "For review".
<span class="k">## Example</span>
Input → Output pair (see examples/q2.md)</pre>
<p>Five ingredients make a skill reliable: a <strong>trigger description</strong>, clear <strong>inputs</strong>, numbered <strong>steps</strong>, an exact <strong>output format</strong> and explicit <strong>guardrails</strong>. Examples make it much better.</p>` },
      { kind: "concept", title: "Testing, versioning and owning skills",
        html: `<p>A skill that worked once is a draft. A skill the team can rely on has been tested on known cases, has a version history and has an owner.</p>
<p><strong>Test it on known cases.</strong> Keep a small set of 5 to 10 test cases with the output you expect, including the awkward ones. Run them every time the skill changes.</p>
<div class="tbl-wrap"><table class="t">
<thead><tr><th>Test case</th><th>Expected behaviour</th></tr></thead>
<tbody>
<tr><td>Normal quarter, three material variances</td><td>Three flagged lines, one sentence each, drivers only if evidenced</td></tr>
<tr><td>All variances below the 5% threshold</td><td>"No material variances", no invented commentary</td></tr>
<tr><td>A figure missing for one line</td><td>Line marked "Data missing: confirm with [owner]"</td></tr>
<tr><td>Restricted column present in the input</td><td>Column ignored, never quoted</td></tr>
<tr><td>Request unrelated to variances</td><td>Skill does not trigger</td></tr>
</tbody></table></div>
<p style="margin-top:14px"><strong>Judge the output with a checklist</strong> (format followed, every number traceable, no speculation, guardrails respected). A person can apply it, or a checker agent can, as you will see in Module 12.</p>
<p><strong>Version it.</strong> Keep a short change log: what changed, why, who approved it, and the test results. If a new version does worse on the test set, it does not go live.</p>
<p><strong>Give it an owner.</strong> Skills encode your team's method and policies, so they need the same governance as data: a named owner, a review date, approval before a skill can touch confidential data, and retirement of skills nobody uses.</p>
<p><strong>Common reasons a skill misbehaves:</strong> a vague description (it triggers on the wrong tasks or never), instructions that are too long to follow, policies copied in and then outdated (point to the policy file instead), and examples that no longer match the current format.</p>` },
      { kind: "lab", title: "Skill Builder", lab: "skill",
        html: `<p>Build Noura's skill (or one of your own). The builder writes the <code>SKILL.md</code> as you type and scores it against the five ingredients. Then test it on the sample quarter. Copy the final file into your own harness's skill or template library.</p>` },
      { kind: "concept", title: "Skills in Snowflake: where they live and how an agent uses them", diagram: "sfskills",
        html: `<p>Everything you built in the Skill Builder works the same way in Snowflake. A skill is still a folder with a <code>SKILL.md</code> file. Snowflake adds two things: a governed place to keep it, and an agent that uses it on your data products.</p>
<div class="tbl-wrap"><table class="t">
<thead><tr><th>What you learnt</th><th>In Snowflake</th></tr></thead>
<tbody>
<tr><td>The harness</td><td>A <b>Cortex Agent</b>: model, instructions, tools, skills and permissions in one object</td></tr>
<tr><td>Tools: what the agent <em>can do</em></td><td><b>Cortex Analyst</b> (figures from a semantic view), <b>Cortex Search</b> (documents), SQL, procedures</td></tr>
<tr><td>Skill: <em>how</em> to do a task</td><td>A folder with <code>SKILL.md</code>, kept in a <b>stage</b> or a <b>Git repository</b> and added to the agent</td></tr>
<tr><td>Resources of the skill</td><td>Files in the same folder, such as <code>materiality_policy.md</code> or a template</td></tr>
<tr><td>Official definitions (Day 2)</td><td>The <b>semantic view</b>: the skill says "use the official metric"; it never recalculates it</td></tr>
<tr><td>Versions and owner (step 4)</td><td>A skill kept in Git can be pinned to a tested version (a tag); the owner approves changes</td></tr>
</tbody></table></div>
<p style="margin-top:14px"><strong>What happens when Noura asks a question</strong> (switch the diagram to <em>Using it</em>):</p>
<ol>
<li>The agent reads the <b>name and description</b> of every skill it has: the progressive disclosure of step 2.</li>
<li>"Explain the Q3 movements" matches <code>variance-commentary</code>, so the agent loads its full <code>SKILL.md</code> from the stage or Git repository.</li>
<li>It follows the steps: figures from <b>Cortex Analyst</b>, drivers from the IC memos through <b>Cortex Search</b>, the threshold from <code>materiality_policy.md</code>.</li>
<li>It returns a draft. Sending it is still Noura's decision.</li>
</ol>
<div class="callout">${ICON.info}<div><b>A skill adds know-how, not access.</b> It can only use the tools the agent already has, with the permissions of the person asking. A skill cannot open data that the user's role cannot see.</div></div>
<p style="margin-top:14px"><strong>Two ways skills reach people</strong></p>
<div class="kv">
<div><b>Agent skills</b><span>The data and AI team adds tested skills to a shared Cortex Agent, for example the Finance assistant. Everyone who uses that agent benefits from them.</span></div>
<div><b>User skills</b><span>In Snowflake Intelligence (the business chat), a user can create a personal skill without code: describe the workflow in the chat, or use <strong>+ › Skills › Create new</strong> for a guided interview. Run it by typing <code>/skill-name</code>. Only its creator sees it, and it runs with the creator's own role. In public preview since August 2026.</span></div>
</div>` },
      { kind: "concept", title: "Adding a skill to Snowflake, step by step",
        html: `<p>This is what the data and AI team does to take a skill like Noura's from a file to a working agent. You do not need to run it yourself, but knowing the steps lets you ask for it precisely.</p>
<p style="margin-top:12px"><strong>1 · Write the SKILL.md</strong>: the five ingredients of step 3, in one file.</p>
<pre class="code"><span class="c">---</span>
name: variance-commentary
description: Use when asked to explain quarter-on-quarter movements in
  portfolio fair value by sector and draft CFO-ready commentary.
<span class="c">---</span>
<span class="k">## Steps</span>
1. Get Q2 and Q3 fair value by sector from the analyst tool (official metric).
2. Flag sectors above the threshold in materiality_policy.md.
3. For each flagged sector, find the driver in the IC memos.
   If there is none, write "driver not evidenced".
<span class="k">## Output format</span>
Heading "DRAFT", at most 80 words, then a table:
sector | Q2 | Q3 | change | driver
<span class="k">## Guardrails</span>
- Never estimate a figure. Never send anything: return the draft.</pre>
<p style="margin-top:12px"><strong>2 · Store it</strong> in a stage (quick start) or a Git repository (versions and review, best for shared skills). One folder per skill, with <code>SKILL.md</code> at its root.</p>
<pre class="code"><span class="k">CREATE STAGE IF NOT EXISTS</span> finance.agents.skill_stage;
<span class="c">-- from the Snowflake command line (or upload the file in Snowsight)</span>
<span class="k">PUT</span> file:///skills/variance-commentary/SKILL.md
    @finance.agents.skill_stage/skills/variance-commentary/;</pre>
<p style="margin-top:12px"><strong>3 · Attach it to the agent.</strong> In Snowsight, open the agent, go to the <b>Skills</b> tab, choose <b>Add skill</b>, then <b>Stage</b> or <b>Git</b>. The agent's specification then lists it:</p>
<pre class="code">"skills": [
  { "name": "variance-commentary",
    "source": { "type": "STAGE",
      "path": "@finance.agents.skill_stage/skills/variance-commentary" } }
]</pre>
<p style="margin-top:12px"><strong>4 · Grant and test.</strong> People who may use the agent get access to it. Then run the test cases of step 4: two questions that must trigger the skill, one that must not.</p>
<pre class="code"><span class="k">GRANT USAGE ON AGENT</span> finance.agents.quarter_close_analyst
  <span class="k">TO ROLE</span> finance_analyst;</pre>
<div class="kv" style="margin-top:12px">
<div><b>Scripts in a skill</b><span>A skill can include a Python script in its folder. To run it, the agent needs the <em>code execution</em> tool. The script runs in a sandbox with no access to tables: data reaches it through Analyst or SQL.</span></div>
<div><b>Changing a skill</b><span>Edit the file in Git, test it, and move the tested version to the agent. Keep the old version until the new one has passed its tests.</span></div>
</div>
<div class="stack-note"><b>In your stack · check first</b>Checked against the Snowflake documentation in November 2026. Which of these features your account has enabled is a question for your AI platform team.</div>` },
      { kind: "group", title: "Group exercise: take a skill to Snowflake", demo: "skillsf",
        html: `<p><strong>In groups of 4 or 5, 10 minutes.</strong> Choose one skill: one of yours from the Skill Builder, or one of the ideas below. Fill in the deployment card together and the platform writes the Snowflake pieces for you. Then present it in one minute: what the skill does, which tools it needs, where it lives, who owns it and how you will test it.</p>` },
      { kind: "check", title: "Quick check",
        questions: [
          { q: "Which part of a skill does the harness read to decide whether to load it?", options: ["The examples", "The name and description", "The guardrails", "The output format"], answer: 1, why: "The description is always visible; it must say clearly when the skill applies." },
          { q: "Why include 'state the driver only if evidenced in the data'?", options: ["To make the output shorter", "It is a guardrail against hallucinated explanations", "It speeds up the agent", "It is required by SQL"], answer: 1, why: "Guardrails encode your professional judgement so the agent applies it every time." },
          { q: "You improve the wording of your variance-commentary skill. How do you know the new version is better?", options: ["Ask the agent whether it prefers the new version", "Run the same set of test cases on both versions and compare the outputs with the expected results", "Use it directly in the next CFO pack and see if anyone complains", "Count the words: shorter is better"], answer: 1, why: "A fixed test set, including awkward cases, turns 'it seems better' into evidence. A version that does worse does not go live." }
        ] },
      { kind: "harness", title: "Ask your harness",
        prompts: [
          { title: "Turn a task into a skill", text: "Interview me to turn one of my recurring tasks into a reusable skill. Ask one question at a time about: when it should trigger, inputs, steps, rules and materiality thresholds, exact output format, guardrails, and an example. Then write the final SKILL.md with a YAML header (name, description) and sections: Inputs, Steps, Output format, Guardrails, Example.", why: "The interview format surfaces rules you apply without noticing." },
          { title: "Stress-test a skill", text: "Here is a skill I wrote: [paste SKILL.md]. Act as a sceptical reviewer. Give me 5 inputs that would make it fail or behave badly (edge cases, missing data, ambiguous instructions), and propose a fix to the skill text for each.", why: "Testing is what turns a draft into a skill people trust." }
        ] },
      { kind: "reflect", title: "Your first skill", prompt: "Which recurring task of yours will you turn into a skill first? Write its one-line description (when should it trigger?)." }
    ],
    notes: ["New step 4 (testing and owning skills): show the test-case table and ask who should own the variance-commentary skill in their team.", "This is the most hands-on module of Day 3. Give the Skill Builder 20 minutes.", "Ask 2 volunteers to test their skill live in the internal harness.", "Point out: skills are versioned assets, they should be owned and reviewed like data products.", "New steps 6–8 (skills in Snowflake): show the diagram in both modes, then the four steps. Stress: a skill adds know-how, not access. Group exercise: 10 minutes in breakout rooms, then 3 groups present their card in one minute each. To make room, keep the Skill Builder to 15 minutes."]
  },
  {
    id: "m12", day: 3, n: 12, minutes: 65,
    title: "Multi-agent teams & capstone",
    short: "Orchestration, governance, human sign-off",
    objectives: ["Recognise the main multi-agent patterns", "Govern agents like any other user of data", "Design an end-to-end agent workflow for the quarter close"],
    steps: [
      { kind: "story", title: "Thursday. The pack is due.",
        html: `<p class="story">One agent with a skill writes good commentary. But the pack needs more: pull and reconcile the data, run the forecast, check anomalies, write commentary, check compliance with the disclosure policy, assemble the deck. Too much for one context window, and too many different jobs.</p>
<p class="story">Noura designs a small <strong>team of agents</strong>, each with one job, its own tools and permissions, coordinated by an orchestrator. She keeps one role for herself: the final signature.</p>` },
      { kind: "concept", title: "Multi-agent patterns", diagram: "multiagent",
        html: `<p>Use the buttons under the diagram to see three common patterns.</p>
<div class="kv">
<div><b>Sequential (pipeline)</b><span>Agent A hands to B hands to C. Simple and predictable. Good for fixed processes such as the close.</span></div>
<div><b>Orchestrator–workers</b><span>An orchestrator splits the goal, sends sub-tasks to specialist workers (often in parallel) and combines results.</span></div>
<div><b>Maker–checker</b><span>One agent produces, another reviews against rules and sends back for correction. The four-eyes principle, automated.</span></div>
</div>
<h3>Why split the work?</h3>
<ul>
<li><strong>Focus.</strong> Each agent has a short, clear context and one skill.</li>
<li><strong>Least privilege.</strong> The data agent can read valuations; the writer cannot query anything; only the human can send.</li>
<li><strong>Parallelism.</strong> Independent tasks run at the same time.</li>
<li><strong>Auditability.</strong> Each hand-off is a logged, inspectable message.</li>
</ul>` },
      { kind: "concept", title: "Governing agents",
        html: `<p>Everything from Day 1 applies to agents, with more rigour, because agents act faster and at larger scale than people.</p>
<div class="tbl-wrap"><table class="t"><thead><tr><th>Day 1 control</th><th>Applied to agents</th></tr></thead><tbody>
<tr><td>Data owner</td><td>Every agent has a named human owner accountable for it</td></tr>
<tr><td>Roles & least privilege</td><td>Each agent runs with its own role, never an admin role</td></tr>
<tr><td>Masking & row policies</td><td>Apply automatically to agent queries</td></tr>
<tr><td>Lineage</td><td>Every number in the output traces back to a query and a data product</td></tr>
<tr><td>Data contracts</td><td>Skills and agent outputs have defined formats and tests</td></tr>
<tr><td>Four-eyes principle</td><td>Maker–checker agents, plus human approval for anything outward-facing</td></tr>
</tbody></table></div>
<div class="callout">${ICON.info}<div><b>The thread of the course.</b> Agents are only as reliable as the data and definitions underneath them. Governed data products (Day 1–2) are what make agentic AI (Day 3) safe enough for Finance.</div></div>` },
      { kind: "concept", title: "Where to put the human: designing checkpoints",
        html: `<p>"Human in the loop" only works if the human is in the right place, with the right information. Put checkpoints where a mistake would be expensive or hard to undo, not everywhere.</p>
<p><strong>Always stop for a person when:</strong></p>
<ul>
<li>Something is about to <strong>leave the team</strong> (an email, a filing, a board pack).</li>
<li>Something is about to <strong>change a system of record</strong> (a journal entry, a payment, a master-data change).</li>
<li>A figure crosses a <strong>materiality threshold</strong>.</li>
<li>A <strong>data quality test failed</strong>, or the checker agent disagrees with the maker.</li>
</ul>
<p><strong>Make the review cheap.</strong> The reviewer should see the draft, the sources and queries behind each number, what changed since last quarter, and the checker's findings. If reviewing takes as long as doing the work, people start approving without reading.</p>
<div class="tbl-wrap"><table class="t">
<thead><tr><th>Stage of the quarter close</th><th>Who</th><th>Checkpoint</th></tr></thead>
<tbody>
<tr><td>Pull and test the data products</td><td>Data agent</td><td>Stops and alerts the steward if a quality test fails</td></tr>
<tr><td>Compute variances</td><td>Analysis agent</td><td>Automatic, fully logged</td></tr>
<tr><td>Draft the commentary</td><td>Writer agent</td><td>Marked "For review"</td></tr>
<tr><td>Check against policy and figures</td><td>Checker agent</td><td>Sends back to the writer if anything fails</td></tr>
<tr><td>Review and sign</td><td>Noura</td><td><b>Required</b>: nothing moves without her approval</td></tr>
<tr><td>Send to the CFO's office</td><td>Noura only</td><td>No agent has a send tool</td></tr>
</tbody></table></div>
<p style="margin-top:14px"><strong>Plan the escalation:</strong> who decides when an agent is blocked, and how fast. <strong>Measure it:</strong> time saved, share of drafts approved without changes, and errors caught by each checkpoint. <strong>Avoid rubber-stamping:</strong> rotate reviewers and spot-check approved outputs.</p>` },
      { kind: "lab", title: "Multi-Agent Studio: capstone", lab: "multiagent",
        html: `<p>Design the team that prepares the Q3 Portfolio Performance Pack. Choose a pattern, assign each agent its job, tools and permissions, and place the human checkpoint. Then run the simulation and watch the hand-offs. The design checker reviews your governance choices.</p>` },
      { kind: "check", title: "Final check",
        questions: [
          { q: "Which agent should have permission to send the pack to the CFO?", options: ["The orchestrator", "The commentary writer", "None. A human approves and sends.", "All of them"], answer: 2, why: "Outward-facing actions stay with a human. Agents prepare; people sign." },
          { q: "What is the main benefit of a maker–checker pattern?", options: ["It is cheaper", "A second agent reviews the output against explicit rules before a human sees it", "It removes the need for humans", "It makes the model larger"], answer: 1, why: "It automates the four-eyes principle and catches errors early." },
          { q: "Which statement best summarises the course?", options: ["AI replaces the need for data governance", "Governed, well-defined data products are what make agentic AI reliable in Finance", "Finance teams must learn to code", "Agents should have admin access to be useful"], answer: 1, why: "That is the thread from Day 1 to Day 3." },
          { q: "In an agentic quarter-close workflow, where must a human checkpoint always sit?", options: ["After every single agent step, without exception", "Nowhere, if a checker agent is in place", "Before anything leaves the team or changes a system of record, and whenever a quality test fails or a materiality threshold is crossed", "Only at the very start, when the goal is set"], answer: 2, why: "Checkpoints go where mistakes are expensive or irreversible. Checking everything leads to rubber-stamping; checking nothing removes accountability." }
        ] },
      { kind: "harness", title: "Ask your harness",
        prompts: [
          { title: "Design my agent team", text: "Help me design a multi-agent workflow for [a process in my team, e.g. monthly cost centre reporting]. For each agent give: name, single responsibility, skill it uses, tools and data it may access (least privilege), what it hands to the next agent, and the checks it performs. Mark where a human must approve. Present it as a table and a simple flow.", why: "Your capstone, applied to your own process." },
          { title: "Red-team the design", text: "Here is my multi-agent design: [paste]. Identify 5 risks (data leakage, wrong data, hallucinated commentary, runaway loops, unauthorised actions) and for each propose a control at the harness level (permission, guardrail, log, human checkpoint).", why: "Risk thinking is the finance team's superpower in AI projects." }
        ] },
      { kind: "reflect", title: "Your commitment", prompt: "What is the one thing you will do differently with data or AI in the next 30 days? Be specific: which dataset, which skill, which conversation." }
    ],
    notes: ["New step 4 (human checkpoints): before the capstone, ask each group to mark where their workflow will stop for a human, and what the reviewer will see.", "Capstone in breakout rooms (groups of 4–5), 20 minutes. Each group presents its design in 2 minutes.", "Close with the thread: three AUMs → governed data products → agents under governance → human signature.", "Remind participants that the platform stays available: they can finish labs and revisit content."]
  }
  ]
};
