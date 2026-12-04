import { Eyebrow } from "../../ui/kit";
import Reveal from "../../ui/Reveal";
import { CAPABILITIES } from "../../data/company";

export default function Capabilities({ index = "07", tone = "" }) {
  return (
    <section id="tech-stack" className={`section caps ${tone}`.trim()} aria-labelledby="caps-title">
      <div className="wrap">
        <header className="shead">
          <Reveal className="shead__label">
            <Eyebrow index={index}>Technology</Eyebrow>
          </Reveal>
          <Reveal delay={1} className="shead__title">
            <h2 id="caps-title" className="t-h2">
              A modern stack, chosen for the problem.
            </h2>
          </Reveal>
        </header>
        <ul className="caps__list">
          {CAPABILITIES.map((c, i) => (
            <Reveal as="li" key={c.name} delay={i % 3} className="caps__row row-fx">
              <h3 className="caps__name">{c.name}</h3>
              <p className="caps__detail">{c.detail}</p>
              <ul className="caps__stack" aria-label={`${c.name} technologies`}>
                {c.stack.map((t) => (
                  <li key={t} className="chip">
                    {t}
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
