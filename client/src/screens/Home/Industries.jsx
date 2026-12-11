import Reveal from "../../ui/Reveal";

/* Homepage "05 / Industries" section, matching the homepage redesign mock-up. */
const ICONS = {
  health: (
    <>
      <path d="M12 21s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z" />
      <path d="M8 12h2l1-2 2 4 1-2h2" />
    </>
  ),
  infra: (
    <>
      <path d="M3 20h18M5 20V10l7-5 7 5v10" />
      <path d="M9 20v-6h6v6" />
    </>
  ),
  hr: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16 14.5a5 5 0 0 1 6 4.5" />
    </>
  ),
  sme: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
};

const CARDS = [
  {
    id: "health",
    title: "Healthcare & Wellness",
    text: "An integrated Ayurvedic marketplace, teleconsultation and personalised care plans.",
    chips: ["Live: AyurMuni"],
  },
  {
    id: "infra",
    title: "Infrastructure & Civil Engineering",
    text: "Tender intelligence, bid management and project reporting for railways, highways and ropeways.",
    chips: ["Consult AI", "BD Portal", "DPR Portal"],
  },
  {
    id: "hr",
    title: "HR & Workforce",
    text: "Attendance, leave, payroll and employee records for growing teams.",
    chips: ["Live: CIPL HRMS"],
  },
  {
    id: "sme",
    title: "Growing Businesses & SMEs",
    text: "Websites, apps and custom tools that grow with you.",
    chips: ["[Add an example]"],
    placeholder: true,
    wide: true,
  },
];

export default function Industries({ index = "05" }) {
  return (
    <section id="industries" className="section indw" aria-labelledby="industries-title">
      <div className="wrap">
        <Reveal className="indw__eyebrow">
          <span className="indw__rule" aria-hidden="true" />
          <b>{index}</b>
          <span className="indw__slash" aria-hidden="true">
            /
          </span>
          <span>Industries</span>
        </Reveal>
        <Reveal delay={1} as="h2" id="industries-title" className="t-h2 indw__title">
          Industries <span className="indw__accent">We Serve</span>
        </Reveal>
        <Reveal delay={2} as="p" className="indw__intro">
          Deep domain experience in sectors where software has to work on project sites, in clinics and across large teams.
        </Reveal>

        <ul className="indw__grid">
          {CARDS.map((card, i) => (
            <Reveal as="li" key={card.id} delay={i} className={card.wide ? "indw__card indw__card--wide" : "indw__card"}>
              <svg
                className="indw__icon"
                aria-hidden="true"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {ICONS[card.id]}
              </svg>
              <h3 className="indw__name">{card.title}</h3>
              <p className="indw__text">{card.text}</p>
              <ul className="indw__chips" aria-label={card.placeholder ? "Example (placeholder)" : "Products"}>
                {card.chips.map((chip) => (
                  <li key={chip} className={card.placeholder ? "indw__chip indw__chip--placeholder" : "indw__chip"}>
                    {chip}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
