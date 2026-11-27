import { LineHeading, Reveal } from "../AboutMotion";
import { STRENGTHS } from "../aboutData";

export default function AboutWhy() {
  return (
    <section className="ab-section ab-why" aria-labelledby="ab-why-title">
      <div className="ab-wrap ab-why-grid">
        <div className="ab-why-aside">
          <p className="ab-kicker">
            <span>06</span> Why AiMantra
          </p>
          <LineHeading
            id="ab-why-title"
            className="ab-h2"
            lines={["What you", "can count on", <em className="ab-serif">from us.</em>]}
          />
          <Reveal as="p" className="ab-section-intro" delay={0.1}>
            No inflated numbers or borrowed logos. Just the standards we hold ourselves to, and where
            you can see them in our own work.
          </Reveal>
        </div>
        <ul className="ab-why-list">
          {STRENGTHS.map((s, i) => (
            <Reveal as="li" key={s.title} className="ab-why-item" delay={i * 0.08}>
              <span className="ab-why-n">0{i + 1}</span>
              <h3 className="ab-why-title">{s.title}</h3>
              <p className="ab-why-text">{s.text}</p>
              <p className="ab-why-proof">
                <span>In practice</span>
                {s.proof}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
