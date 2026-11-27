// Content for the About page. Everything here is drawn from AiMantra's own
// site and its live products; no invented stats, clients or awards.

export const img = (name) => `${process.env.PUBLIC_URL}/about/${name}`;

export const LIVE_PRODUCTS = [
  "AyurMuni",
  "Consult AI",
  "CIPL HRMS",
  "Business Development Portal",
  "DPR Portal",
];

export const PRINCIPLES = [
  {
    n: "01",
    key: "Problem before pixels.",
    area: "How we approach problems",
    text:
      "We don't open a design tool until we can explain your problem in your own words. The brief is where we start; the conversation with the people doing the work is the real spec.",
  },
  {
    n: "02",
    key: "Simple is engineered.",
    area: "How we design",
    text:
      "Clean interfaces take more work, not less. We remove steps, not capability, so the software feels obvious from the first day someone logs in.",
  },
  {
    n: "03",
    key: "Innovation has to earn its place.",
    area: "How we innovate",
    text:
      "AI, automation and new frameworks go in where they save someone real time, like pulling eligibility criteria out of a long tender document. Never as decoration.",
  },
  {
    n: "04",
    key: "Built to be lived with.",
    area: "How we develop",
    text:
      "Readable code, sensible architecture and tested releases, because the real life of a product starts the day after launch.",
  },
];

export const SERVICES = [
  {
    id: "web",
    title: "Website Development",
    short: "Websites that explain you in seconds and turn visitors into enquiries.",
    text:
      "Fast, search-friendly, mobile-first websites with a clear story and a clear next step. Built on modern frameworks, easy for your team to keep up to date.",
    builds: ["Company & brand websites", "Product and landing pages", "Content-managed sites", "SEO & performance foundations"],
    seen: { label: "AyurMuni", href: "#ab-work" },
    visual: { src: "ayurmuni.webp", alt: "AyurMuni home page with its Obesity, Diabetes, Thyroid risk-check banner", caption: "AyurMuni — ayurmuni.com", url: "ayurmuni.com" },
  },
  {
    id: "webapp",
    title: "Web Application Development",
    short: "The platforms your team and customers log into every day.",
    text:
      "Browser-based products with real accounts, roles, workflows and dashboards. We design the data model and the screens together, so the system matches how decisions actually get made.",
    builds: ["Role-based portals", "Dashboards & reporting", "Workflows & approvals", "APIs & integrations"],
    seen: { label: "Consult AI", href: "#ab-work" },
    visual: { src: "consultai.webp", alt: "Consult AI home page: find, evaluate, and win the right civil tenders", caption: "Consult AI — tender intelligence workspace", url: "civilmantra.consult-ai.in" },
  },
  {
    id: "mobile",
    title: "Mobile Application Development",
    short: "Your service, in your customer's pocket.",
    text:
      "Android and iOS experiences designed for thumbs, small screens and patchy networks, using native or cross-platform stacks such as Flutter and React Native depending on what the product needs.",
    builds: ["Customer-facing apps", "Field & employee apps", "Booking and consultation flows", "Notifications & offline support"],
    seen: { label: "AyurMuni on mobile", href: "#ab-work" },
    visual: { src: "ayurmuni-mobile.webp", alt: "AyurMuni on a phone: personalised Ayurvedic care and health concerns", caption: "AyurMuni — mobile view", phone: true },
  },
  {
    id: "custom",
    title: "Custom Software Development",
    short: "When nothing off the shelf fits, we build the thing that does.",
    text:
      "HR, operations, reporting and internal tools shaped around your process instead of the other way round. Secure by default, with access controls and audit trails where they matter.",
    builds: ["HRMS & payroll", "Progress & project reporting", "Internal tools & automation", "Data migration & integration"],
    seen: { label: "CIPL HRMS", href: "#ab-enterprise" },
    visual: { src: "hrms.webp", alt: "CIPL HRMS sign-in screen", caption: "CIPL HRMS — cipl.aimantrahrms.com", url: "cipl.aimantrahrms.com" },
  },
];

export const FEATURED = [
  {
    id: "ayurmuni",
    name: "AyurMuni",
    sector: "Healthcare · Consumer platform",
    lead:
      "An Ayurveda platform where people consult verified MD Ayurveda doctors online, understand their Prakriti, and follow personalised diet, yoga and care plans.",
    built: [
      "Online doctor consultations",
      "Prakriti (body-type) assessment",
      "Health-concern discovery",
      "Care-plan packages",
      "Diet & yoga programmes",
    ],
    href: "https://www.ayurmuni.com/",
    hrefLabel: "Visit ayurmuni.com",
    main: { src: "ayurmuni.webp", alt: "AyurMuni desktop home page" },
    second: { src: "ayurmuni-mobile.webp", alt: "AyurMuni mobile home page", phone: true },
  },
  {
    id: "consultai",
    name: "Consult AI",
    sector: "Infrastructure · AI platform",
    lead:
      "A tender-intelligence workspace for infrastructure contractors and consultants. It surfaces relevant civil tenders, extracts RFP criteria and supports bid / no-bid decisions, with engineers reviewing what the AI extracts.",
    built: [
      "Tender discovery & filtering",
      "Instant RFP criteria extraction",
      "Bid documentation & costing",
      "Value-engineering requests",
      "Bid analytics & insights",
    ],
    href: "https://civilmantra.consult-ai.in/",
    hrefLabel: "Visit Consult AI",
    note: "A CivilMantra product",
    main: { src: "consultai.webp", alt: "Consult AI landing page with tender feature panel" },
    second: { src: "consultai-workflow.webp", alt: "Consult AI workspace stages: discover tenders, examine specifications, evaluate bid documentation and costing", w: 1301, h: 358 },
  },
];

export const ENTERPRISE = [
  {
    id: "hrms",
    name: "CIPL HRMS",
    kind: "Human resource management",
    text: "Employee records, attendance, leave and payroll workflows in one secure system for the CIPL team.",
    src: "hrms.webp",
    alt: "CIPL HRMS sign-in page",
    links: [
      { label: "About our HRMS", to: "/projects/hrms" },
      { label: "Portal", href: "https://cipl.aimantrahrms.com/" },
    ],
  },
  {
    id: "bd",
    name: "Business Development Portal",
    kind: "Bid & pipeline management",
    text: "Tracks new RFPs and notices across sectors, states and clients, and follows each bid from Discover to Evaluate, Prepare and Submit.",
    src: "bd.webp",
    alt: "Business Development Portal sign-in page with the Discover, Evaluate, Prepare, Submit stages",
    links: [{ label: "Portal", href: "https://businessdevelopment.aimantra.co/" }],
  },
  {
    id: "dpr",
    name: "DPR Portal",
    kind: "Project reporting",
    text: "A role-based dashboard where the DPR team signs in to record and review project reporting in one place.",
    src: "dpr.webp",
    alt: "DPR Portal sign-in page",
    links: [{ label: "Portal", href: "https://www.dpr.aimantra.co/" }],
  },
];

export const PROCESS = [
  {
    id: "understand",
    title: "Understand",
    verb: "We listen first.",
    text:
      "We sit with the people who will use the software, map how the work happens today, and agree on what success looks like in terms your business already measures.",
    outputs: ["Requirement map", "Scope & priorities", "Estimate and timeline"],
    you: "Workshops with the people closest to the work",
  },
  {
    id: "design",
    title: "Design",
    verb: "Flows first, then screens.",
    text:
      "We design the journey before the interface. You click through realistic prototypes before any production code is written, so changes are cheap and decisions are visible.",
    outputs: ["User flows", "Wireframes", "Clickable prototype"],
    you: "Design reviews and sign-off",
  },
  {
    id: "develop",
    title: "Develop",
    verb: "Built in short, visible cycles.",
    text:
      "Development runs in short iterations with regular demos on a staging environment. You watch the product take shape and steer it while it is still easy to steer.",
    outputs: ["Iteration demos", "Staging environment", "Clean, documented code"],
    you: "Regular demos and feedback",
  },
  {
    id: "test",
    title: "Test",
    verb: "Proven before it's public.",
    text:
      "Functional, device and edge-case testing, plus acceptance testing where your own team runs real scenarios before anything goes live.",
    outputs: ["QA across devices", "User acceptance testing", "Performance & security checks"],
    you: "Acceptance testing with real scenarios",
  },
  {
    id: "deliver",
    title: "Deliver",
    verb: "Launch is the beginning.",
    text:
      "Deployment, handover and team onboarding, followed by improvements guided by how people actually use the product once it's live.",
    outputs: ["Deployment", "Team onboarding", "Support & improvements"],
    you: "Launch planning and training",
  },
];

export const STRENGTHS = [
  {
    title: "Quality-focused development",
    text: "Code that is reviewed, tested and structured to be maintained, not just to survive a demo.",
    proof: "Internal portals ship with role-based access and activity logging.",
  },
  {
    title: "Modern technology solutions",
    text: "React, Node.js, Python, Flutter, cloud and applied AI, chosen for the problem rather than the trend.",
    proof: "Consult AI uses AI to extract eligibility criteria from tender documents.",
  },
  {
    title: "Creative problem-solving",
    text: "When a process doesn't fit a template, we design software that fits the process.",
    proof: "AyurMuni turns Ayurveda's Prakriti framework into a guided online assessment.",
  },
  {
    title: "Business-oriented thinking",
    text: "We judge our work by hours saved, decisions made faster and customers served better.",
    proof: "The BD Portal mirrors the real bid lifecycle: Discover, Evaluate, Prepare, Submit.",
  },
];
