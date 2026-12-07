import { Eyebrow } from "../../ui/kit";
import Reveal from "../../ui/Reveal";
import { DIFFERENCE } from "../../data/company";

export default function Capabilities({ index = "07", tone = "" }) {
  return (
    <section id="difference" className={`section caps ${tone}`.trim()} aria-labelledby="caps-title">
      <div className="wrap">
        <header className="shead">
          <Reveal className="shead__label">
            <Eyebrow index={index}>Difference</Eyebrow>
          </Reveal>
          <Reveal delay={1} className="shead__title">
            <h2 id="caps-title" className="t-h2">
              What the market gives. What we give.
            </h2>
          </Reveal>
          <Reveal delay={2} className="shead__aside">
            <p>Same problem space. A different standard for how software should earn its place.</p>
          </Reveal>
        </header>

        <div className="caps__compare" role="table" aria-label="Market default versus AiMantra">
          <div className="caps__cols" role="row" aria-hidden="true">
            <span className="caps__col-label caps__col-label--topic" />
            <span className="caps__col-label">What the market gives</span>
            <span className="caps__col-label caps__col-label--ours">What we give</span>
          </div>
          <ul className="caps__list">
            {DIFFERENCE.map((row, i) => (
              <Reveal as="li" key={row.id} delay={i % 3} className="caps__row row-fx" role="row">
                <p className="caps__topic" role="rowheader">
                  {row.topic}
                </p>
                <p className="caps__market" role="cell">
                  {row.market}
                </p>
                <p className="caps__ours" role="cell">
                  {row.ours}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
