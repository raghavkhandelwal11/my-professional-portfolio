export type PlateName =
  | "race"
  | "ridge"
  | "rank"
  | "swap"
  | "route"
  | "query"
  | "board"
  | "gap"
  | "gate";

export type Project = {
  slug: string;
  name: string;
  line: string;
  where: "IIT Bombay" | "Own project";
  role: string;
  status: string;
  stack: string[];
  plate: PlateName;
  /** What the drawing shows, in words. */
  plateText: string;
  links: { label: string; href: string }[];
  problem: string;
  work: { title: string; body: string }[];
  result: string[];
  next?: string;
  shots?: { src: string; alt: string; width: number; height: number }[];
};

/** In the order they appear on the home page. */
export const projects: Project[] = [
  {
    slug: "siliconia",
    name: "Siliconia",
    line: "A live electronics marketplace, planned like a company would and built by parallel coding agents.",
    where: "Own project",
    role: "Everything: requirements, design, agent workflow, review, deployment",
    status: "Live demo store",
    stack: ["Go", "PostgreSQL", "Redis", "Next.js", "TypeScript", "Server-Sent Events", "Playwright", "k6", "Docker", "GitHub Actions"],
    plate: "race",
    plateText: "5,000 dots rush a narrow gate and exactly 50 get through, like the flash-deal test.",
    links: [
      { label: "Visit the store", href: "https://siliconia-shopping.netlify.app" },
      { label: "Read the design docs", href: "https://github.com/raghavkhandelwal11/Siliconia" },
    ],
    problem:
      "I wanted to learn the whole path from business requirements to a live server, on a product where mistakes would show: six kinds of users, money, stock that runs out, and no room for “it mostly works”.",
    work: [
      {
        title: "Write the plan before the code",
        body: "Business requirements first, then a technical spec, a low-level design and seven milestones. Every task has a “done when” check, so an agent and I agree on what finished means.",
      },
      {
        title: "Give each agent one job and the right context",
        body: "One task, one Claude Code session, one git worktree. Each session reads the same design docs, the repo’s own rules and an OpenAPI contract. The frontend’s API client is generated from that contract, and the build fails if the two drift apart.",
      },
      {
        title: "Let the gate decide, not the mood",
        body: "Nothing merges on trust. CI runs race tests, integration tests on a real PostgreSQL and Redis, Playwright journeys and security scans.",
      },
      {
        title: "Never sell what isn’t there",
        body: "A Redis gate, conditional SQL updates and timed holds protect flash deals. One test sends 5,000 buyers after 50 units and checks that exactly 50 are sold.",
      },
      {
        title: "Keep product pages fast and prices honest",
        body: "Product pages are cached, with a live block for the price. Stock and deal counters arrive over Server-Sent Events.",
      },
    ],
    result: [
      "70+ merged pull requests across the two code repositories",
      "Zero oversold units in the 5,000-buyer race test",
      "123 requests a second on the live server, 0 errors, p95 of 338 ms",
      "A restore drill that matched the database row for row",
    ],
    next: "Load tests also caught search slowing from under 10 ms to about 700 ms at 20,000 products. The fix is planned: a precomputed listing table, better indexes and a cache for popular queries.",
    shots: [{ src: "/shots/siliconia.webp", alt: "Siliconia’s storefront, which trades under the shop name Siliconics", width: 1440, height: 900 }],
  },
  {
    slug: "virtual-labs",
    name: "Virtual Labs",
    line: "Lab experiments that run in a browser, for students who may never see the real equipment.",
    where: "IIT Bombay",
    role: "Software engineer, frontend (official title: Project Research Assistant)",
    status: "In use, January 2023 to now",
    stack: ["React", "TypeScript", "PWA", "Service workers", "JWT", "REST", "WCAG 2.1", "GitLab CI/CD", "Docker"],
    plate: "ridge",
    plateText: "Many traces stacked like hills, each one moving on its own.",
    links: [
      { label: "Outreach portal", href: "https://iitb.vlabs.co.in/outreachportal/" },
      { label: "About Virtual Labs", href: "https://www.vlab.co.in/" },
    ],
    problem:
      "Good lab equipment is expensive and unevenly spread. Virtual Labs, a Government of India initiative, puts experiments online. They have to be correct, usable on a slow phone, and clear to someone meeting the idea for the first time.",
    work: [
      {
        title: "180+ simulations, one framework",
        body: "I built the interface for 180+ simulations in React and an in-house TypeScript framework. I designed that framework in layers, so a new type of experiment plugs in without changing the UI.",
      },
      {
        title: "Shared parts for four platforms",
        body: "One accessible component library covers forms, validation and error handling across four production platforms.",
      },
      {
        title: "Apps that work without a signal",
        body: "Offline-first apps for CSIR’s Jigyasa programme, which reaches 120K+ teachers and students, and for Ayushman Bharat. They install like an app and keep working when the network doesn’t.",
      },
      {
        title: "Tools for the people running it",
        body: "Dashboards for admins and three tiers of outreach coordinators to plan workshops and track usage.",
      },
      {
        title: "Better habits for the team",
        body: "I mentored two junior developers through code reviews and brought Claude Code, Codex and Gemini into our daily work.",
      },
    ],
    result: [
      "1M+ learners in workshops across India",
      "120K+ teachers and students on the Jigyasa platform",
      "The programme’s public counter showed 21,005 workshops and 534 nodal centres in December 2026",
    ],
    shots: [
      { src: "/shots/outreach.webp", alt: "The outreach portal’s public dashboard with a map of nodal centres across India", width: 1440, height: 900 },
      { src: "/shots/jigyasa.webp", alt: "The CSIR Jigyasa platform’s home page on a tablet", width: 1100, height: 864 },
    ],
  },
  {
    slug: "support-assistant",
    name: "Support Assistant",
    line: "A production chatbot that ranks answers, and says so when it isn’t sure.",
    where: "IIT Bombay",
    role: "Solo: knowledge base, ranking, interface, tests",
    status: "Live in production",
    stack: ["JavaScript", "IDF ranking", "Shadow DOM", "CI linting"],
    plate: "rank",
    plateText: "Bars race for first place. Only the one that crosses a dashed threshold turns solid.",
    links: [],
    problem:
      "The outreach programme has a lot of activities, rules and guidelines. A wrong answer about a rule is worse than no answer, so the bot had to know when to stop.",
    work: [
      {
        title: "Write down what everyone knows",
        body: "I documented the programme’s activities, rules and guidelines as a knowledge base of 105 entries.",
      },
      {
        title: "Rank answers without a black box",
        body: "Rare words count for more than common ones, phrases beat single words, and synonyms map to one term. It runs with no dependencies, and every score can be explained.",
      },
      {
        title: "Fix the ranking with real questions",
        body: "As the knowledge base grew, long answers began outranking precise ones. I stopped matching on answer text and tuned the weights on real queries.",
      },
      {
        title: "Hand over to a person",
        body: "Confidence tiers decide what happens. Strong matches get an answer. Weak ones go to human support instead of a guess.",
      },
      {
        title: "Make mistakes hard to add",
        body: "A linter fails the build on duplicate questions, keywords that can never match and an index that is out of date. The bot itself drops into any page with one script tag, sealed off with Shadow DOM.",
      },
    ],
    result: [
      "Live in production on the outreach portal",
      "105 entries covering the whole programme",
      "One script tag to add it to any page",
    ],
    next: "The next version adds an evaluation set of real queries, then sentence embeddings beside the current ranking, so I can measure whether they help. The small search on this site’s home page uses the same idea.",
  },
  {
    slug: "k-swap",
    name: "K-SWAP",
    line: "Registration for kidney paired donation, where a wrong field is not a small bug.",
    where: "IIT Bombay",
    role: "Frontend",
    status: "Built with the TATA Center",
    stack: ["React", "Redux Toolkit", "TypeScript", "Tailwind CSS", "JWT"],
    plate: "swap",
    plateText: "Two pairs of points that cannot connect straight across, until their lines cross over.",
    links: [{ label: "Visit K-SWAP", href: "https://kswap.vlabsdev.in/index.html" }],
    problem:
      "Sometimes a person wants to give a kidney to someone they love and isn’t a match. Two such pairs can swap. Finding those swaps starts with complete, accurate records from busy hospital doctors.",
    work: [
      {
        title: "Break a long form into steps",
        body: "Donor and recipient registration runs over several steps, each checked before the next one opens.",
      },
      {
        title: "Build verification into the flow",
        body: "Doctors sign in, register pairs and verify their details in one place.",
      },
      {
        title: "Feed the matching algorithm clean data",
        body: "The records go to the research team’s cross-pair matching algorithm. The algorithm is their work. My job was to make sure it gets data it can trust.",
      },
    ],
    result: ["Donor and recipient registration and verification moved online for hospital doctors"],
    shots: [{ src: "/shots/kswap.webp", alt: "K-SWAP’s sign-in page with separate paths for patients and doctors", width: 1100, height: 864 }],
  },
  {
    slug: "tharnet",
    name: "TharNet",
    line: "Neighbourhood shops, online. Four apps that share one contract, in English and Hindi.",
    where: "Own project",
    role: "Everything, from product brief to working software",
    status: "Working build, code on request",
    stack: ["React 19", "TypeScript", "Tailwind CSS", "Node.js", "Express", "Socket.IO", "PostgreSQL", "SQLite", "Leaflet"],
    plate: "route",
    plateText: "A route draws itself through a street grid, from a shop to a front door.",
    links: [],
    problem:
      "The shop on the corner knows its customers better than any warehouse does. It just isn’t online. TharNet lets people order from shops near them, agree a price in chat, and get it delivered or pick it up.",
    work: [
      {
        title: "Four apps, one contract",
        body: "Buyers, shops, delivery partners and admins each get their own app. All of them share one API contract file, so a renamed field fails type-checking on both sides.",
      },
      {
        title: "Orders that can’t contradict themselves",
        body: "Orders move through six states. If a shop accepts at the same moment a buyer cancels, only one of them can win.",
      },
      {
        title: "Two languages, checked by the compiler",
        body: "Every screen works in English and Hindi. A missing translation stops the build.",
      },
      {
        title: "Live, and honest about reconnecting",
        body: "Orders and chat update over Socket.IO, and the app fetches the latest state again after a dropped connection.",
      },
    ],
    result: [
      "4 role-specific apps from one shared contract",
      "An end-to-end API test that runs the full order lifecycle for every role",
      "3 rounds of feedback, with each design decision and its reason recorded in the repo",
    ],
    shots: [{ src: "/shots/tharnet.webp", alt: "TharNet’s landing page", width: 1440, height: 900 }],
  },
  {
    slug: "phc-health-command",
    name: "PHC Health Command",
    line: "Ask a hospital database a question out loud and get a chart back.",
    where: "Own project",
    role: "Everything",
    status: "Open source, synthetic data",
    stack: ["Python", "FastAPI", "SQLite", "Next.js", "Recharts", "Web Speech API", "Docker"],
    plate: "query",
    plateText: "A spoken wave turns into a bar chart.",
    links: [{ label: "Read the code", href: "https://github.com/raghavkhandelwal11/Public-Health-Registry" }],
    problem:
      "Hospital data usually sits in tables that only an analyst can question. I wanted anyone to be able to ask in plain words, without the answer ever being made up.",
    work: [
      {
        title: "Turn a question into an intent",
        body: "A Python service works out what is being asked and picks out the hospital, doctor, specialty, month or state.",
      },
      {
        title: "Keep the SQL on rails",
        body: "Questions map to parameterised templates, not free-form SQL. The same question always gives the same answer, and nothing typed in can become a query.",
      },
      {
        title: "Answer like a person would",
        body: "The dashboard replies with a chart and a short written summary, and takes voice input.",
      },
    ],
    result: ["Typed or spoken questions answered with SQL, charts and a summary", "Deterministic and safe from SQL injection by design"],
    shots: [{ src: "/shots/phc.webp", alt: "PHC answering “Top hospitals by revenue” with key insights and a bar chart", width: 1440, height: 900 }],
  },
  {
    slug: "tchess",
    name: "Tchess",
    line: "A chess trainer that explains your mistake while you’re still annoyed about it.",
    where: "Own project",
    role: "Everything",
    status: "Open source",
    stack: ["React 19", "Stockfish (WebAssembly)", "Web Workers", "Web Speech API", "Glicko-2"],
    plate: "board",
    plateText: "An evaluation curve swings between white and black across a faint chessboard.",
    links: [{ label: "Read the code", href: "https://github.com/raghavkhandelwal11/Tchess" }],
    problem:
      "Chess engines tell you the best move. They rarely tell you why yours was worse, in a way you will remember next game.",
    work: [
      {
        title: "Keep the engine off the main thread",
        body: "Stockfish runs in a Web Worker, so the board stays smooth while it thinks.",
      },
      {
        title: "Grade every move",
        body: "The tutor measures how much each move gave away and reads its feedback aloud.",
      },
      {
        title: "Track real progress",
        body: "Glicko-2 ratings for each time control, plus the name of the opening you are playing.",
      },
    ],
    result: ["Engine analysis in the browser, with no server"],
    shots: [{ src: "/shots/tchess.webp", alt: "A Tchess game after three moves, with clocks and a move list", width: 1440, height: 900 }],
  },
  {
    slug: "gynaecam",
    name: "GynaeCam",
    line: "A screening app for medical staff working where the internet isn’t.",
    where: "IIT Bombay",
    role: "Frontend",
    status: "Internal project",
    stack: ["Next.js", "TypeScript", "PWA", "jsPDF", "Docker", "GitLab CI"],
    plate: "gap",
    plateText: "A trace loses its connection, keeps recording as dots, and joins up again.",
    links: [],
    problem:
      "Cervical screening often happens on site, far from a reliable connection. Staff need records, reference images and a report on the spot.",
    work: [
      {
        title: "Offline first",
        body: "It installs like an app and works without a connection.",
      },
      {
        title: "Reference images side by side",
        body: "Staff can compare what they see with reference images for the two standard visual tests, VIA and VILI.",
      },
      {
        title: "A report before the patient leaves",
        body: "Patient records turn into a PDF on the device.",
      },
    ],
    result: ["Records, comparison and reporting in one installable app", "Packaged with Docker and deployed through GitLab CI"],
  },
  {
    slug: "strikeplus",
    name: "StrikePlus",
    line: "A trading bot whose main job is talking itself out of bad trades.",
    where: "Own project",
    role: "Everything",
    status: "Open source, paper trading by default",
    stack: ["Python", "FastAPI", "scikit-learn", "pandas", "web3.py", "Next.js", "WebSocket", "Docker"],
    plate: "gate",
    plateText: "Signals travel along a price line. Most stop at a gate and a few pass.",
    links: [{ label: "Read the code", href: "https://github.com/raghavkhandelwal11/StrikePlus_Crypto_Trading_Bot" }],
    problem:
      "It is easy to write a bot that trades. It is harder to write one that knows when not to.",
    work: [
      {
        title: "Make every signal earn it",
        body: "Eight strategies suggest trades. A Random Forest model has to confirm each one, then a risk manager with a kill switch has the last word.",
      },
      {
        title: "Count the costs",
        body: "It skips trades that gas, fees and slippage would turn into a loss.",
      },
      {
        title: "Test on the past first",
        body: "A backtester reports Sharpe ratio, maximum drawdown and win rate before anything runs live.",
      },
    ],
    result: ["Eight strategies behind one model gate and one risk manager", "Live dashboard over WebSocket"],
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
