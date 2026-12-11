import { Eyebrow } from "../../ui/kit";
import Reveal from "../../ui/Reveal";
import { SERVICE_DETAILS } from "./serviceContent";
import ServiceArt from "./ServiceArt";
import "./services.css";

/*
 * "Four services. One team accountable for all of it." overview cards.
 * Moved from the Services page to the homepage; /#services lands here.
 */
/* ---------- B. Overview ---------- */
export default function ServicesOverview() {
  return (
    <section id="services" className="section svx svx-overview" aria-labelledby="svx-ov-title">
      <div className="wrap">
        <header className="shead">
          <Reveal className="shead__label">
            <Eyebrow index="01">What we do</Eyebrow>
          </Reveal>
          <Reveal delay={1} className="shead__title">
            <h2 id="svx-ov-title" className="t-h2">
              Four services. One team accountable for all of it.
            </h2>
          </Reveal>
          <Reveal delay={2} className="shead__aside">
            <p>
              Strategy, design, engineering and support stay under one roof, so nothing gets lost between the website,
              the app and the systems behind them.
            </p>
          </Reveal>
        </header>

        <ul className="svx-cards">
          {SERVICE_DETAILS.map((s, i) => (
            <Reveal as="li" key={s.id} delay={i} className="svx-card-wrap">
              <a className="svx-card" href={`#${s.id}`} data-k={s.key} aria-labelledby={`${s.id}-card`}>
                <span className="svx-card__top">
                  <span className="svx-card__num">{s.num}</span>
                  <span className="svx-card__go" aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="14" height="14">
                      <path d="M4 12L12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </span>
                </span>
                <span className="svx-card__art">
                  <ServiceArt kind={s.key} />
                </span>
                <span className="svx-card__body">
                  <h3 id={`${s.id}-card`} className="svx-card__title">
                    {s.title}
                  </h3>
                  <span className="svx-card__text">{s.card}</span>
                </span>
                <span className="svx-card__tags">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
