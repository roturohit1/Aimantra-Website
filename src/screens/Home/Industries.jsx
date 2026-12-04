import { Eyebrow } from "../../ui/kit";
import Reveal from "../../ui/Reveal";
import { pub } from "../../ui/Media";
import { INDUSTRIES } from "../../data/company";
import { byId } from "../../data/work";
import { Link } from "../../navigation";

export default function Industries({ index = "04" }) {
  return (
    <section id="industries" className="section industries tone-paper2" aria-labelledby="industries-title">
      <div className="wrap">
        <header className="shead">
          <Reveal className="shead__label">
            <Eyebrow index={index}>Industries</Eyebrow>
          </Reveal>
          <Reveal delay={1} className="shead__title">
            <h2 id="industries-title" className="t-h2">
              Where our software is already at work.
            </h2>
          </Reveal>
          <Reveal delay={2} className="shead__aside">
            <p>We only list a sector when one of our live products is the evidence.</p>
          </Reveal>
        </header>

        <ul className="ind__grid">
          {INDUSTRIES.map((ind, i) => {
            const p = byId[ind.projectId];
            return (
              <Reveal as="li" key={ind.id} delay={i} className="ind">
                <Link to={p.caseStudy || `/projects#${p.id}`} className="ind__link">
                  <div className="ind__media">
                    <img
                      src={pub(ind.image)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: ind.position }}
                    />
                    <span className="ind__num">0{i + 1}</span>
                  </div>
                  <h3 className="ind__name">{ind.name}</h3>
                  <p className="ind__text">{ind.text}</p>
                  <p className="ind__ev">
                    <span>Evidence</span> {ind.evidence}
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
