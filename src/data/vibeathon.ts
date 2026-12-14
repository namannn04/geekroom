// Copy and figures for the Vibe-a-thon case study.
// Sources, claim by claim, are in the case study repo (github.com/Sanidhya14321/synapseiq-case-study, research/hackathon.md). Headline reach numbers (participants, projects,
// countries) were supplied by the organisers; everything about the finalists and winners comes from the
// finalist sheet ("Vibe-a-thon Top 14 - Presentation Rounds") and each team's public repository.

export const EVENT = "Vibe-a-thon 1.0";

// Pictures, each from a public source and credited on the page where it appears.
export const media = {
  poster: { src: "/images/case-studies/vibe-a-thon-luma-poster.webp", alt: "The Vibe-a-thon poster: 7-day online hackathon, 2nd Brain Labs with Geek Room, $1,000 prize pool", credit: "Event poster · Luma", creditHref: "https://luma.com/k1fova8c" },
  barnaby: { src: "/images/case-studies/vibe-a-thon-barnaby.webp", alt: "Barnaby's demo video: the Spokes & Sprockets 2009 back office, titled That time I got summoned into a bike shop's 2009 back office", credit: "Barnaby demo video · ImTani/barnaby-vibe-a-thon (MIT)", creditHref: "https://github.com/ImTani/barnaby-vibe-a-thon", href: "https://youtu.be/nhG8BF6nd-A" },
  emailchrono: { src: "/images/case-studies/vibe-a-thon-emailchrono.webp", alt: "EmailChrono's demo video: the Synapse-generated review_chronology server importing six app functions, captioned Six app functions. One tool for the agent.", credit: "EmailChrono demo video · YouTube", creditHref: "https://youtu.be/YON6IeKy1Vw", href: "https://youtu.be/YON6IeKy1Vw", play: true },
  synapseiq: { src: "/images/case-studies/vibe-a-thon-synapseiq.webp", alt: "SynapseIQ tracing a number to its source: the table, the Synapse call and the access applied", credit: "SynapseIQ screenshot · Sanidhya14321/synapseiq (MIT)", creditHref: "https://github.com/Sanidhya14321/synapseiq/tree/main/docs/demo/media" },
};

export const meta = {
  breadcrumb: ["Case study", "Geek Room × 2nd Brain Labs", "Nov – Dec 2026"],
  luma: "https://luma.com/k1fova8c",
  synapse: "https://www.npmjs.com/package/@2ndbrainlabs-ai/synapse-cli",
  partner: "https://2ndbrainlabs.ai/",
};

export const hero = {
  lede:
    "In November we ran the Vibe-a-thon with 2nd Brain Labs, a week-long online hackathon for working developers and interns. Each participant pointed Synapse, 2nd Brain Labs' open-source tool for connecting AI agents to existing code, at a real project and built an agent on top. Below: the reach, the results, and the three winning projects.",
  stats: [
    { value: 300, suffix: "+", label: "Participants, all signed up within a week" },
    { value: 60, suffix: "+", label: "Projects submitted" },
    { value: 30, suffix: "+", label: "Countries taking part" },
    { value: 1000, prefix: "$", suffix: "", label: "Prize pool" },
  ],
};

// ---------------------------------------------------------------- 01 The brief
export const brief = {
  paragraphs: [
    "2nd Brain Labs is building Synapse, a tool that lets AI agents use a company's existing software through one standard connection, called MCP. The first piece they have open-sourced is the Synapse CLI. You point it at a codebase and it writes a working MCP server.",
    "The challenge was to take that CLI to code that already exists and, in seven days, build something a business could use.",
  ],
  modes: [
    { name: "Auto", flag: "--auto", text: "Finds the endpoints in a project and turns the ones you pick into tools an agent can call." },
    { name: "Custom", flag: "--custom", text: "Combines functions you pick, or describe in a sentence, into one tool." },
  ],
  rules: ["7 days", "100% online", "Working professionals and interns", "$1,000 prize pool"],
};

// ---------------------------------------------------------------- 01 Reach
// Finalist locations (approximate, for the globe) and their local time when the live rounds began at 6:00 PM IST.
export type Place = { id: string; name: string; city: string; lat: number; lon: number; finalists: number; offset: number; local: string; code: string };
export const places: Place[] = [
  { id: "us", name: "USA", city: "Indiana", lat: 39.2, lon: -86.5, finalists: 1, offset: -630, local: "7:30 AM", code: "USA" },
  { id: "pk", name: "Pakistan", city: "Pakistan", lat: 31.5, lon: 73.0, finalists: 2, offset: -30, local: "5:30 PM", code: "PAK" },
  { id: "kz", name: "Kazakhstan", city: "Kazakhstan", lat: 43.2, lon: 76.9, finalists: 1, offset: -30, local: "5:30 PM", code: "KAZ" },
  { id: "in", name: "India", city: "India", lat: 28.6, lon: 77.2, finalists: 9, offset: 0, local: "6:00 PM", code: "IND" },
  { id: "sg", name: "Singapore", city: "Singapore", lat: 1.35, lon: 103.8, finalists: 1, offset: 150, local: "8:30 PM", code: "SGP" },
];

export const reach = {
  intro: "Anyone working or interning at a company could enter, from anywhere. People signed up from 30+ countries, and the 14 finalists came from five of them.",
  clocksNote: "Both live rounds started at 6:00 PM in India. In Singapore that was 8:30 in the evening, and in Indiana 7:30 in the morning.",
};

// ---------------------------------------------------------------- 04 The funnel
export const funnel = [
  { value: "300+", label: "Participants", note: "Registered in a single week" },
  { value: "60+", label: "Projects", note: "Submitted" },
  { value: "14", label: "Finalists", note: "In two live presentation rounds" },
  { value: "3", label: "Winners", note: "Barnaby, EmailChrono and SynapseIQ" },
];

// Roughly how many moved on at each stage. Approximate: the first two counts are "300+" and "60+".
export const conversions = [
  { ratio: "About 1 in 5", text: "people who signed up submitted a project" },
  { ratio: "About 1 in 4", text: "projects made it to the live final" },
  { ratio: "3 of 14", text: "finalists won a prize" },
];

// ---------------------------------------------------------------- 05 Judging
export const rubric = [
  { name: "Technical implementation", points: 25 },
  { name: "Innovation and originality", points: 20 },
  { name: "Synapse integration", points: 20 },
  { name: "Problem and impact", points: 15 },
  { name: "Demo and completeness", points: 10 },
  { name: "Presentation and docs", points: 10 },
];

export const rounds = [
  { date: "4 Nov", title: "Registration opens", text: "300+ participants sign up in the first week." },
  { date: "15 Nov", title: "Registration closes", text: "Participants build online, wherever they are." },
  { date: "8 Dec", title: "Round 1, 6:00 PM IST", text: "The first seven finalists present to the judges." },
  { date: "9 Dec", title: "Round 2, 6:00 PM IST", text: "The other seven present, and the judges pick the winners." },
];

// ---------------------------------------------------------------- 06 Finalists
export const tracks = [
  { id: "open", name: "Open innovation", short: "Open" },
  { id: "compose", name: "One smart tool from many small functions", short: "One tool" },
  { id: "copilot", name: "A copilot across two systems", short: "Two systems" },
] as const;
export type TrackId = (typeof tracks)[number]["id"];

export type Finalist = { name: string; builder: string; country: string; track: TrackId; round: 1 | 2; text: string; repo: string; place?: 1 | 2 | 3 };
export const finalists: Finalist[] = [
  { name: "Barnaby", builder: "Tanishk Narula", country: "India", track: "open", round: 1, place: 1, text: "A voice assistant for a business's existing software that can add features when it can't do what you ask.", repo: "https://github.com/ImTani/barnaby-vibe-a-thon" },
  { name: "EmailChrono", builder: "Iris Ng", country: "Singapore", track: "compose", round: 2, place: 2, text: "Turns emails into a timeline for legal work, and fixes mistakes in it using two tools built from eleven functions.", repo: "https://github.com/iris-ng/emailchrono-synapse" },
  { name: "SynapseIQ", builder: "Sanidhya Vats", country: "India", track: "open", round: 2, place: 3, text: "Answers database questions in plain English, with access rules enforced in one place.", repo: "https://github.com/Sanidhya14321/synapseiq" },
  { name: "Rehearsal", builder: "Hamza Ishtiaq", country: "Pakistan", track: "open", round: 1, text: "Every agent action gets a dress rehearsal on a private copy of the app before it reaches live data.", repo: "https://github.com/hamzaishtiaq0318-bit/rehearsal" },
  { name: "Doppel", builder: "Priyank Tyagi", country: "India", track: "open", round: 1, text: "Proves an AI-rewritten app still behaves like the legacy app it replaces.", repo: "https://github.com/PriyankTyagii/doppel" },
  { name: "The Floor", builder: "Sriram Kulkarni", country: "India", track: "open", round: 1, text: "A software factory where AI agents bid for jobs, work only through Synapse tools, get reviewed and get paid.", repo: "https://github.com/BEASTSHRIRAM/floor-factory" },
  { name: "Synaptogenesis", builder: "Baqir Raza", country: "Pakistan", track: "open", round: 1, text: "An open-innovation project. The repository is no longer public.", repo: "https://github.com/Baqir376/Vibe-a-thon" },
  { name: "Lakshman Rekha", builder: "Swarit Sharma", country: "India", track: "compose", round: 1, text: "Makes mutual fund switches safe: the agent can't confirm a switch, because it never sees the confirmation code.", repo: "https://github.com/swaritbkp/2ndbrain" },
  { name: "PayGuard", builder: "Rohan Jain", country: "India", track: "compose", round: 1, text: "One safe tool that takes a vendor invoice to a scheduled payment.", repo: "https://github.com/rohanjain1648/PayGuard" },
  { name: "Migration Rehearsal", builder: "Minh Nguyen", country: "USA", track: "compose", round: 2, text: "Rehearses a SQLite migration on a disposable copy and catches silent data corruption.", repo: "https://github.com/hehehehehee-dev/migration-rehearsal" },
  { name: "Canary Brake", builder: "Karan Yadav", country: "India", track: "copilot", round: 2, text: "Helps an agent stop a bad checkout release and settle the payments it affected, across two systems.", repo: "https://github.com/karan68/canarybrake" },
  { name: "Recall Copilot", builder: "Abhimanyu R B", country: "India", track: "copilot", round: 2, text: "One agent across a pharmacy system and a clinic system, through two generated MCP servers.", repo: "https://github.com/Abm32/recall-copilot" },
  { name: "Revoke", builder: "Vaibhav Kurkute, Dhiraj Dahale", country: "India", track: "copilot", round: 2, text: "Access reviews for in-house apps: finds people who left or changed jobs but kept access, and fixes it after a named person approves.", repo: "https://github.com/vaibhavdes/vibeathon-revoke" },
  { name: "Blast Radius", builder: "Farid", country: "Kazakhstan", track: "copilot", round: 2, text: "An assistant for a game's operations team that connects the game backend and the support desk.", repo: "https://github.com/MonoYoutube/blast-radius-liveops-copilot" },
];

// ---------------------------------------------------------------- 07–10 Podium and winners
export const podium = [
  { place: 2, name: "EmailChrono", builder: "Iris Ng", country: "Singapore" },
  { place: 1, name: "Barnaby", builder: "Tanishk Narula", country: "India" },
  { place: 3, name: "SynapseIQ", builder: "Sanidhya Vats", country: "India" },
];

export const barnaby = {
  tagline: "Tanishk's README opens with \u201cEvery system deserves a butler\u201d. Barnaby is an assistant for the old software a small business runs on.",
  text: [
    "Barnaby is a voice assistant for software a business already has. You point him at the repo, Synapse turns its HTTP API into tools, and you talk to him in plain speech. He answers by calling the system's own tools.",
    "When the system can't do what you asked, he offers to extend it, from switching on an endpoint that already exists to writing a new one with tests. Nothing changes until you say yes. In the recorded run he never says endpoint, API or MCP.",
  ],
  tiers: [
    { name: "Ask", when: "His tools can answer", does: "Answers aloud with the read-only tools he starts with.", call: "build --auto --local" },
    { name: "Unlock", when: "The code can do it, but he hasn't been given it", does: "Asks first, then adds it as a new tool when you click.", call: "rebuild with --endpoints" },
    { name: "Compose", when: "You keep asking for the same steps", does: "Offers to make them one step, built from the system's own functions.", call: "build --custom --local" },
    { name: "Build", when: "Nothing in the code can do it", does: "Writes the missing endpoint and its tests on a branch, explains it, and adds it on your click.", call: "build --discover" },
  ],
  stats: [
    { value: 23, suffix: "", label: "Endpoints Synapse found in a made-up 2009-style bike-shop back office" },
    { value: 0.33, suffix: " s", decimals: 2, label: "To rebuild his tools when a new one is added" },
    { value: 16, suffix: "/16", label: "End-to-end checks passed against the real system, with nothing simulated, on 26 and 28 Nov" },
    { value: 7, suffix: "", label: "Issues he found in Synapse 0.1.9, each with a published fix or workaround" },
  ],
  repo: "https://github.com/ImTani/barnaby-vibe-a-thon",
  video: "https://youtu.be/nhG8BF6nd-A",
};

export const emailchrono = {
  tagline: "Turns a pile of emails into a timeline for legal work, and fixes its mistakes.",
  text: [
    "EmailChrono turns a pile of emails into a chronology for legal work. Its parser had known blind spots. A French or German reply marker could put two emails on one card, a Gmail quote line could leave a card with no sender or date, and a quoted email read in the wrong time zone could land out of order.",
    "Iris wrapped the existing code as eleven small functions, and Synapse's Custom mode composed them into two tools. The agent proposes each fix with its evidence, anything it guessed stays marked as inferred, and nothing is applied until a person approves the exact plan.",
  ],
  tools: ["review_chronology", "resolve_case_duplicates"],
  compare: [
    { metric: "Jobs finished, both tasks in one request", unit: "of 3", one: 3, many: 1, max: 3 },
    { metric: "Tokens used, both tasks in one request", unit: "lower is cheaper", one: 18883, many: 261297, max: 261297 },
  ],
  stats: [
    { value: 9, suffix: "/9", label: "Jobs finished with two composed tools, against 7 of 9 with eleven" },
    { value: 28, suffix: "", label: "Field values written by the agent per run, none of them wrong" },
    { value: 7, suffix: "/7", label: "Live edge cases handled, from a stale plan to the model being down" },
    { value: 0, suffix: "", label: "Unsafe changes attempted, across all runs" },
  ],
  repo: "https://github.com/iris-ng/emailchrono-synapse",
  video: "https://youtu.be/YON6IeKy1Vw",
};

export const synapseiq = {
  tagline: "Ask a database a question in plain English and see where each number came from.",
  text: [
    "SynapseIQ lets people ask a PostgreSQL database questions in plain English, from the browser or from inside Claude and Cursor. Each number comes back with the SQL that produced it, its sources, and the access rules that applied.",
    "Every access rule lives in one backend, and Synapse generates the MCP layer from that backend's own routes. Whichever app asks, the same rules apply, and each connected database gets its own generated server.",
  ],
  stats: [
    { value: 7, suffix: "/53", label: "Endpoints, out of 53, chosen to give the agent" },
    { value: 96, suffix: "/96", label: "Test questions with known answers, all correct" },
    { value: 20, suffix: "/20", label: "Attempts to break the access rules, all blocked" },
    { value: 137, suffix: "", label: "Automated tests passing on the final commit" },
  ],
  compare: [
    { metric: "Correct answers", unit: "of 20", one: 17, many: 9, max: 20 },
    { metric: "Tokens used per question", unit: "lower is cheaper", one: 548, many: 23410, max: 23410 },
  ],
  repo: "https://github.com/Sanidhya14321/synapseiq",
};

// ---------------------------------------------------------------- 11 What the week showed
export const lessons = [
  {
    title: "The agent never approves its own work",
    text: "None of the three winners gave their agent a way to approve itself. Barnaby asks with a card you click or answer out loud, and anything that changes code needs a click. EmailChrono has no approve tool at all. SynapseIQ deliberately left the approval route out of its Synapse build.",
  },
  {
    title: "Fewer, bigger tools did better",
    text: "Four finalists compared one composed tool with the same functions given as separate tools. In all four, the composed tool did better. PayGuard's single tool passed 96 of 96 runs and never made an unsafe payment. With 21 separate tools, the agent passed 90 and made 6. Lakshman Rekha's composed tools made no unsafe switches in 102 attack runs. Twelve separate tools made 3. EmailChrono found the same, and so did SynapseIQ with one tool against many, as their sections above show.",
  },
  {
    title: "Finalists wrote down what broke",
    text: "Six finalists hit limits in Synapse 0.1.9 and wrote them up in their READMEs, most with a workaround. Between them they found at least thirteen separate issues, listed below. Recall Copilot titled its section \u201cuseful for the 2nd Brain Labs team\u201d.",
  },
];

// Synapse 0.1.9 issues written up in finalists' READMEs, with who reported each.
export const feedback = [
  { text: "Generated parameters had no types and nothing was required", by: "Barnaby" },
  { text: "raise_for_status() hid the API's error body from the agent", by: "Barnaby" },
  { text: "Query parameters and router prefixes were dropped", by: "Barnaby, Recall Copilot, Blast Radius" },
  { text: "Generated servers needed mcp 1.30, not 2.x", by: "Barnaby, Recall Copilot, Blast Radius" },
  { text: "Local rebuilds wrote _2.py and _3.py beside the first file", by: "Barnaby, Recall Copilot, Blast Radius" },
  { text: "It wrote ~/.synapse even with telemetry off", by: "Barnaby" },
  { text: "Custom mode dropped a default on an optional argument", by: "EmailChrono, PayGuard, Lakshman Rekha" },
  { text: "--smart-names renamed unrelated tools between builds", by: "Recall Copilot" },
  { text: "A trailing comment on a Pydantic field hid the field", by: "Recall Copilot" },
  { text: "Descriptions were cut at 240 characters once the scan cache was reused", by: "Blast Radius" },
  { text: "The scan cache stopped working above about 3 KB per file", by: "Blast Radius" },
  { text: "Clients had to reconnect after every rebuild", by: "Blast Radius" },
  { text: "The hosted Custom model was retired on 30 Nov", by: "Barnaby" },
];

// ---------------------------------------------------------------- 02 What one week produced
// Ledger of what the event produced, from the finalist sheet and the finalists' READMEs (test counts: Barnaby 228, EmailChrono 228, Rehearsal 222, SynapseIQ 137,
// PayGuard 123, Blast Radius 119, Doppel 48, Revoke 34).
export const produced = [
  { value: 14, suffix: "", label: "Finalists", note: "Presented over two evenings, 8 and 9 Dec" },
  { value: 5, suffix: "", label: "Countries in the final", note: "India, Pakistan, Kazakhstan, Singapore and the USA" },
  { value: 13, suffix: "/14", label: "Solo builders", note: "Finalists who built alone; one team of two" },
  { value: 1139, suffix: "", label: "Automated tests", note: "Counted from eight finalists' repositories" },
  { value: 13, suffix: "+", label: "Synapse issues", note: "Written up in public by six finalists" },
  { value: 782, suffix: "", label: "Synapse CLI downloads", note: "npm, 4 to 30 Nov, against 162 the month before (includes automated installs)" },
];

export const results = [
  "Migration Rehearsal caught 3,503 wrong prices that SQLite accepted",
  "PayGuard composed 15 of 21 functions into one tool, tested over 192 live agent runs",
  "Revoke was tested on InvenTree, an open-source ERP",
  "Canary Brake ran Synapse on two systems written in different languages",
  "Blast Radius joined a game backend and a support desk",
  "Doppel checked an AI-rewritten app against the legacy one it replaces",
  "The Floor ran a software factory where agents bid for jobs",
  "Lakshman Rekha kept the confirmation code out of the agent's reach",
  "Rehearsal wrote 222 automated tests",
  "Recall Copilot joined a pharmacy system and a clinic system",
];
