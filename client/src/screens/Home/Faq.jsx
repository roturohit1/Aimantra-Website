import { useState } from "react";
import Reveal from "../../ui/Reveal";

/* Homepage "09 / FAQ" section, last on the homepage. Text from the homepage redesign mock-up. */
const FAQS = [
  {
    q: "How much does a website or app cost?",
    a: "It depends on scope. [Websites typically start at ₹X and apps at ₹X.] You get a fixed quote in your free proposal.",
  },
  {
    q: "How long does a project take?",
    a: "[A typical website takes X to Y weeks, and a web or mobile app X to Y months.] You see working software at every stage.",
  },
  {
    q: "Who owns the code?",
    a: "[You do. Full source code and IP transfer to you on final payment.]",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. Onboarding, support and improvements are part of every engagement. [Add support plan terms.]",
  },
  {
    q: "Do you sign an NDA?",
    a: "[Yes, before we discuss any project details.]",
  },
  {
    q: "Do you work with clients outside Gurugram?",
    a: "[Yes, with clients across India and abroad, online and in person.]",
  },
];

export default function Faq({ index = "09" }) {
  // Only one item open at a time; the first is open by default. null = all closed.
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section faqh" aria-labelledby="faq-title">
      <div className="wrap faqh__grid">
        <div className="faqh__aside">
          <Reveal className="faqh__eyebrow">
            <span className="faqh__rule" aria-hidden="true" />
            <b>{index}</b>
            <span aria-hidden="true">/</span>
            <span>FAQ</span>
          </Reveal>
          <Reveal delay={1} as="h2" id="faq-title" className="t-h2 faqh__title">
            Frequently
            <br />
            Asked
            <br />
            <span className="faqh__accent">Questions</span>
          </Reveal>
        </div>

        <Reveal delay={1} className="faqh__list">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            const btnId = `faq-q-${i + 1}`;
            const panelId = `faq-a-${i + 1}`;
            return (
              <div key={item.q} className={`faqh__item${isOpen ? " is-open" : ""}`}>
                <h3 className="faqh__q">
                  <button
                    type="button"
                    id={btnId}
                    className="faqh__btn"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{item.q}</span>
                    <span className="faqh__icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={btnId} className="faqh__panel" aria-hidden={!isOpen}>
                  <div className="faqh__panel-in">
                    <p className="faqh__a">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
