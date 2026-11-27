const shot = (name) => `${process.env.PUBLIC_URL}/about/${name}`;

export const SERVICES = [
  {
    id: "sv-web",
    num: "01",
    kicker: "Website Development",
    title: "Websites that explain the work, then ask for the next step.",
    text: "Fast, search-friendly sites with a clear story. Built on modern frameworks so your team can keep the content current after launch.",
    points: [
      "Company and product websites",
      "Landing pages with a single, obvious action",
      "Content you can update without a developer",
      "Performance and search foundations",
    ],
    image: shot("ayurmuni.webp"),
    alt: "AyurMuni home page with its Obesity, Diabetes and Thyroid risk-check banner",
    caption: "AyurMuni",
    url: "ayurmuni.com",
    href: "https://www.ayurmuni.com/",
  },
  {
    id: "sv-apps",
    num: "02",
    kicker: "Web Application Development",
    title: "The platforms people log into every working day.",
    text: "Browser products with accounts, roles, workflows and dashboards. The data model and the screens are designed together, so the system matches how decisions are actually made.",
    points: [
      "Role-based portals",
      "Dashboards and reporting",
      "Approvals and handoffs",
      "APIs and third-party integrations",
    ],
    image: shot("consultai.webp"),
    alt: "Consult AI landing page with its tender feature panel",
    caption: "Consult AI",
    url: "civilmantra.consult-ai.in",
    href: "https://civilmantra.consult-ai.in/",
  },
  {
    id: "sv-mobile",
    num: "03",
    kicker: "Mobile App Development",
    title: "The same service, sized for a hand and a moving connection.",
    text: "Android and iOS experiences designed for thumbs, short sessions and uneven networks. Native or cross-platform, chosen for the product rather than the trend.",
    points: [
      "Customer-facing apps",
      "Field and employee apps",
      "Booking and consultation flows",
      "Notifications and offline support",
    ],
    image: shot("ayurmuni-mobile.webp"),
    alt: "AyurMuni on a phone: personalised Ayurvedic care and health concerns",
    caption: "AyurMuni on mobile",
    url: "ayurmuni.com",
    href: "https://www.ayurmuni.com/",
    phone: true,
  },
  {
    id: "sv-software",
    num: "04",
    kicker: "Custom Software Development",
    title: "When the shelf product bends the process, we build the other way.",
    text: "HR, operations, reporting and internal tools shaped around how your team already works. Access controls and an audit trail where the work requires them.",
    points: [
      "HR, attendance and payroll workflows",
      "Project and progress reporting",
      "Internal tools and automation",
      "Data migration and integration",
    ],
    image: shot("hrms.webp"),
    alt: "CIPL HRMS sign-in screen",
    caption: "CIPL HRMS",
    url: "Case study",
    to: "/projects/hrms",
    aside: {
      image: shot("bd.webp"),
      alt: "Business Development Portal sign-in page",
      caption: "BD Portal",
    },
  },
];

export const CAPABILITIES = [
  { name: "Interfaces", detail: "React and considered interface systems, built to stay clear as the product grows." },
  { name: "Applications", detail: "Node.js and Python services, with the data model designed before the screens harden." },
  { name: "Mobile", detail: "Flutter and React Native when one codebase serves the product, native when the platform demands it." },
  { name: "Applied AI", detail: "Used where it removes a real task, such as reading criteria out of a long tender document." },
  { name: "Cloud", detail: "Hosting, environments and releases arranged so a launch is repeatable, not a one-night event." },
  { name: "Integrations", detail: "APIs, existing tools and the data you already have, connected instead of replaced." },
];

export const PROCESS = [
  {
    num: "01",
    title: "Understand",
    text: "We sit with the people who will use the software, map the work as it happens today, and agree what finished looks like.",
  },
  {
    num: "02",
    title: "Design",
    text: "Flows first, then screens. You click through a prototype before production code, while changes are still inexpensive.",
  },
  {
    num: "03",
    title: "Develop",
    text: "Short cycles and a staging environment. You watch the product take shape and steer it while it can still be steered.",
  },
  {
    num: "04",
    title: "Prove",
    text: "Device, edge-case and acceptance testing, with your team running real scenarios before anything is public.",
  },
  {
    num: "05",
    title: "Deliver",
    text: "Deployment, handover and training. Launch is the start of support, not the end of the relationship.",
  },
];

export const REASONS = [
  {
    num: "01",
    title: "The brief comes from the work",
    text: "We do not open a design tool until we can explain the problem in your words. The conversation with the people doing the job is the real specification.",
  },
  {
    num: "02",
    title: "Simple is the harder build",
    text: "We remove steps, not capability, so the software feels obvious on the first day someone signs in.",
  },
  {
    num: "03",
    title: "Technology has to earn its place",
    text: "AI, automation and new frameworks go in where they save time. They are not added as decoration.",
  },
  {
    num: "04",
    title: "Built to be lived with",
    text: "Readable code, a sensible architecture and tested releases, because the life of a product starts the day after launch.",
  },
];
