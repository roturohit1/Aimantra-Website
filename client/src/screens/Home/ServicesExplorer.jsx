import { useState } from "react";
import { Eyebrow, TextLink } from "../../ui/kit";
import Reveal from "../../ui/Reveal";
import { BrowserFrame, PhoneFrame } from "../../ui/Media";
import { useCmsProjectMap, useCmsServices } from "../../data/cms";

function Visual({ s, byId }) {
  const proof = byId[s.proof];
  const proofName = proof?.name || s.title;
  return s.phone ? (
    <div className="svx__phone">
      <PhoneFrame src={s.image} alt={`${proofName} on a phone`} />
    </div>
  ) : (
    <BrowserFrame url={s.url} src={s.image} alt={`${proofName}: an example of ${s.title.toLowerCase()}`} />
  );
}

/**
 * Four services. Choosing one (hover, focus or tap) swaps the live example
 * beside it, so the visitor sees real work for each capability.
 */
export default function ServicesExplorer({ index = "03", headingId = "services-title" }) {
  const { data: SERVICES } = useCmsServices();
  const { byId } = useCmsProjectMap();
  const [active, setActive] = useState(0);
  const current = SERVICES[active] || SERVICES[0];

  return (
    <section id="services" className="section svx tone-blue grain" data-tone="dark" aria-labelledby={headingId}>
      <div className="wrap svx__wrap">
        <header className="shead">
          <Reveal className="shead__label">
            <Eyebrow index={index}>Services</Eyebrow>
          </Reveal>
          <Reveal delay={1} className="shead__title">
            <h2 id={headingId} className="t-h2">
              Four ways we move a business forward.
            </h2>
          </Reveal>
          <Reveal delay={2} className="shead__aside">
            <p>Each one is something we already run in production. Choose a service to see where it lives.</p>
          </Reveal>
        </header>

        <div className="svx__grid">
          <ol className="svx__list">
            {SERVICES.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.id} className={`svx__item row-fx${on ? " is-on" : ""}`}>
                  <button
                    type="button"
                    className="svx__btn"
                    aria-expanded={on}
                    aria-controls={`svx-panel-${s.id}`}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => window.matchMedia?.("(hover: hover)").matches && setActive(i)}
                    onFocus={() => setActive(i)}
                  >
                    <span className="svx__num">{s.num}</span>
                    <span className="svx__name">{s.title}</span>
                    <span className="svx__plus" aria-hidden="true" />
                  </button>
                  <div className="svx__detail" id={`svx-panel-${s.id}`}>
                    <p className="svx__line">{s.line}</p>
                    <div className="svx__inline-visual">
                      <Visual s={s} byId={byId} />
                    </div>
                    <ul className="svx__points">
                      {(s.points || []).map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                    <TextLink to={`/services#${s.id}`}>More on {s.title.toLowerCase()}</TextLink>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="svx__panel" aria-live="polite">
            <div className="svx__stack">
              {SERVICES.map((s, i) => (
                <div key={s.id} className={`svx__slide${i === active ? " is-on" : ""}`} aria-hidden={i !== active}>
                  <Visual s={s} byId={byId} />
                </div>
              ))}
            </div>
            {current && (
              <div className="svx__caption">
                <p className="svx__seen">
                  Seen in <strong>{byId[current.proof]?.name || current.proof}</strong>
                </p>
                <p className="svx__text">{current.text}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
