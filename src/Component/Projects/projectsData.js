/**
 * Homepage project showcase.
 * Replace any entry here when real project copy or screenshots are ready.
 * Order is the on-page project number (01, 02, …). The UI reads this list only.
 */

const photo = (name) => `${process.env.PUBLIC_URL}/about/${name}`;
const preview = (name) => `${process.env.PUBLIC_URL}/projects/${name}`;

const SHOWCASE_PROJECTS = [
  {
    id: "ayurmuni",
    name: "AyurMuni",
    navLabel: "AyurMuni",
    category: "Healthcare",
    description:
      "An Ayurveda platform where people consult verified doctors online, understand their Prakriti, and follow personalised diet, yoga and care plans.",
    image: photo("ayurmuni.webp"),
    alt: "AyurMuni home page with its Obesity, Diabetes and Thyroid risk-check banner",
    images: [
      { src: photo("ayurmuni-01.jpg"), alt: "AyurMuni home banner for Obesity, Diabetes and Thyroid risk checks" },
      { src: photo("ayurmuni-06.jpg"), alt: "AyurMuni care categories for Prakriti, doctors, medicine, diet and yoga" },
      { src: photo("ayurmuni-03.jpg"), alt: "AyurMuni health concerns including diabetes, gut, thyroid and sleep" },
      { src: photo("ayurmuni-07.jpg"), alt: "AyurMuni featured Ayurvedic brands" },
      { src: photo("ayurmuni-04.jpg"), alt: "AyurMuni doctor profiles" },
      { src: photo("ayurmuni-08.jpg"), alt: "AyurMuni medicines catalogue" },
      { src: photo("ayurmuni-mobile.webp"), alt: "AyurMuni mobile home with doctors and health concerns" },
    ],
    href: "https://www.ayurmuni.com/",
    external: true,
    host: "ayurmuni.com",
    origin: "center 22%",
    position: "center 18%",
  },
  {
    id: "consultai",
    name: "Consult AI",
    navLabel: "Consult AI",
    category: "AI Platform",
    description:
      "A tender-intelligence workspace that surfaces relevant civil tenders, extracts RFP criteria, and supports bid or no-bid decisions.",
    image: photo("consultai.webp"),
    alt: "Consult AI landing page with its tender feature panel",
    images: [
      { src: photo("consultai.webp"), alt: "Consult AI landing page with its tender feature panel" },
      { src: photo("consultai-workflow.webp"), alt: "Consult AI workspace from tender discovery through bid strategy" },
    ],
    href: "https://civilmantra.consult-ai.in/",
    external: true,
    host: "civilmantra.consult-ai.in",
    origin: "center 18%",
    position: "center 12%",
  },
  {
    id: "hrms",
    name: "CIPL HRMS",
    navLabel: "CIPL HRMS",
    category: "Enterprise",
    description:
      "Employee records, attendance, leave and payroll workflows in one secure system for the CIPL team.",
    image: photo("hrms.webp"),
    alt: "CIPL HRMS sign-in screen",
    href: "/projects/hrms",
    external: false,
    host: "Case study",
    origin: "center center",
    position: "center center",
  },
  {
    id: "bd",
    name: "Business Development Portal",
    navLabel: "BD Portal",
    category: "Bid Pipeline",
    description:
      "Tracks new RFPs and notices across sectors, states and clients, and follows each bid from Discover to Evaluate, Prepare and Submit.",
    image: preview("bd-dashboard.svg"),
    alt: "Sample Business Development tender dashboard with placeholder figures",
    images: [
      { src: preview("bd-dashboard.svg"), alt: "Sample tender dashboard with placeholder counts" },
      { src: preview("bd-tenders.svg"), alt: "Sample tender list with fictional rows" },
      { src: preview("bd-emd.svg"), alt: "Sample EMD list with placeholder amounts" },
      { src: preview("bd-certifications.svg"), alt: "Sample certifications table with fictional projects" },
    ],
    href: "https://businessdevelopment.aimantra.co/",
    external: true,
    host: "businessdevelopment.aimantra.co",
    origin: "center center",
    position: "center center",
  },
  {
    id: "dpr",
    name: "DPR Portal",
    navLabel: "DPR Portal",
    category: "Project Reporting",
    description:
      "A role-based dashboard where the team signs in to record and review project reporting in one place.",
    image: photo("dpr.webp"),
    alt: "DPR Portal sign-in page",
    href: "https://www.dpr.aimantra.co/",
    external: true,
    host: "dpr.aimantra.co",
    origin: "center center",
    position: "center center",
  },
  {
    id: "ecommerce",
    name: "E-commerce Platform",
    navLabel: "E-commerce",
    category: "Retail",
    description:
      "A demonstration storefront for browsing a catalogue, reviewing a cart and walking through checkout.",
    image: preview("ecommerce.svg"),
    alt: "Demonstration preview of an e-commerce storefront layout",
    href: null,
    external: false,
    demo: true,
    host: "Demo preview",
    origin: "center center",
    position: "center center",
  },
  {
    id: "healthcare",
    name: "Healthcare Management System",
    navLabel: "Healthcare",
    category: "Clinical",
    description:
      "A demonstration workspace for appointments, patient records and day-to-day clinical coordination.",
    image: preview("healthcare.svg"),
    alt: "Demonstration preview of a healthcare management layout",
    href: null,
    external: false,
    demo: true,
    host: "Demo preview",
    origin: "center center",
    position: "center center",
  },
  {
    id: "business-app",
    name: "Custom Business Application",
    navLabel: "Business Application",
    category: "Operations",
    description:
      "A demonstration application for requests, approvals and everyday business operations in one place.",
    image: preview("business.svg"),
    alt: "Demonstration preview of a custom business application layout",
    href: null,
    external: false,
    demo: true,
    host: "Demo preview",
    origin: "center center",
    position: "center center",
  },
];

export default SHOWCASE_PROJECTS;
