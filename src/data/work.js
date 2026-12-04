/**
 * AiMantra's real work. Every screen and reel under /public/work was captured
 * from the live product on 3 Dec 2026. Nothing here is invented: no client
 * logos, metrics or testimonials. Update this file when a project changes.
 */

const w = (name) => `/work/${name}`;

export const PROJECTS = [
  {
    id: "ayurmuni",
    name: "AyurMuni",
    sector: "Healthcare & wellness",
    type: "Consumer platform · Web + mobile",
    year: "Live",
    summary:
      "An Ayurveda platform where people consult verified MD Ayurveda doctors online, understand their Prakriti, and follow personalised diet, yoga and care plans.",
    built: [
      "Online doctor consultations",
      "Prakriti (body-type) assessment",
      "Health-concern discovery",
      "Care-plan packages",
      "Diet and yoga programmes",
      "Medicines and products catalogue",
    ],
    services: ["Website", "Web application", "Mobile experience"],
    url: "https://www.ayurmuni.com/",
    host: "ayurmuni.com",
    desktop: w("ayurmuni-desktop.webp"),
    mobile: w("ayurmuni-mobile.webp"),
    reel: w("reel-ayurmuni.mp4"),
    poster: w("reel-ayurmuni.webp"),
    alt: "AyurMuni home page: personalised Ayurvedic care with MD Ayurveda doctors",
    mobileAlt: "AyurMuni on a phone: consultations and health concerns",
  },
  {
    id: "consultai",
    name: "Consult AI",
    sector: "Infrastructure & civil engineering",
    type: "AI platform · Web application",
    year: "Live",
    summary:
      "A tender-intelligence workspace for infrastructure contractors and consultants. It surfaces relevant civil tenders, extracts RFP criteria and supports bid or no-bid decisions, with engineers reviewing what the AI extracts.",
    built: [
      "Tender discovery and filtering",
      "Instant RFP criteria extraction",
      "Bid documentation and costing",
      "Value-engineering requests",
      "Bid analytics and insights",
    ],
    services: ["Web application", "Applied AI"],
    note: "A CivilMantra product",
    url: "https://civilmantra.consult-ai.in/",
    host: "civilmantra.consult-ai.in",
    desktop: w("consultai-desktop.webp"),
    mobile: w("consultai-mobile.webp"),
    reel: w("reel-consultai.mp4"),
    poster: w("reel-consultai.webp"),
    workflow: "/about/consultai-workflow.webp",
    alt: "Consult AI landing page: find, evaluate and win the right civil tenders",
    mobileAlt: "Consult AI on a phone",
  },
  {
    id: "hrms",
    name: "CIPL HRMS",
    sector: "HR & workforce",
    type: "Enterprise portal · Custom software",
    year: "Live",
    summary:
      "Employee records, attendance, leave and payroll workflows in one secure system for the CIPL team.",
    built: ["Employee records", "Attendance", "Leave workflows", "Payroll workflows", "Role-based access"],
    services: ["Custom software", "Web application"],
    url: "https://cipl.aimantrahrms.com/",
    host: "cipl.aimantrahrms.com",
    caseStudy: "/projects/hrms",
    desktop: w("hrms-desktop.webp"),
    mobile: w("hrms-mobile.webp"),
    alt: "CIPL HRMS sign-in screen",
    mobileAlt: "CIPL HRMS sign-in on a phone",
  },
  {
    id: "bd",
    name: "Business Development Portal",
    short: "BD Portal",
    sector: "Business development & bidding",
    type: "Enterprise portal · Custom software",
    year: "Live",
    summary:
      "Tracks new RFPs and notices across sectors, states and clients, and follows each bid from Discover to Evaluate, Prepare and Submit.",
    built: ["Tender register", "Discover → Evaluate → Prepare → Submit pipeline", "EMD tracking", "Certifications register"],
    services: ["Custom software", "Web application"],
    url: "https://businessdevelopment.aimantra.co/",
    host: "businessdevelopment.aimantra.co",
    desktop: w("bd-desktop.webp"),
    mobile: w("bd-mobile.webp"),
    alt: "Business Development Portal sign-in: every bid, from tender notice to final submission",
    mobileAlt: "Business Development Portal sign-in on a phone",
  },
  {
    id: "dpr",
    name: "DPR Portal",
    sector: "Project reporting",
    type: "Enterprise portal · Custom software",
    year: "Live",
    summary: "A role-based dashboard where the team signs in to record and review project reporting in one place.",
    built: ["Role-based sign-in", "Project reporting entries", "Review dashboard"],
    services: ["Custom software", "Web application"],
    url: "https://www.dpr.aimantra.co/",
    host: "dpr.aimantra.co",
    desktop: w("dpr-signin.webp"),
    alt: "DPR Portal sign-in panel",
    cropped: true,
  },
];

export const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

/** Concept layouts kept from the earlier site, clearly labelled as demonstrations. */
export const CONCEPTS = [
  {
    id: "ecommerce",
    name: "E-commerce storefront",
    text: "Browsing a catalogue, reviewing a cart and walking through checkout.",
    image: "/projects/ecommerce.svg",
  },
  {
    id: "healthcare",
    name: "Healthcare management",
    text: "Appointments, patient records and day-to-day clinical coordination.",
    image: "/projects/healthcare.svg",
  },
  {
    id: "business-app",
    name: "Custom business application",
    text: "Requests, approvals and everyday operations in one place.",
    image: "/projects/business.svg",
  },
];
