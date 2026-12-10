import { Eyebrow } from "../../ui/kit";
import Reveal from "../../ui/Reveal";
import ScrollWords from "../../ui/ScrollWords";
import { useCmsSite } from "../../data/cms";

/**
 * The statement, split into phrases so the key ones can carry an accent:
 *   em  = italic in brand blue; key = underlined in Ai Crimson.
 * Joined with spaces it reads exactly as the original sentence.
 */
const PHRASES = [
  { t: "Most software asks a business to change how it works. We do it" },
  { t: "the other way round:", c: "em", glue: true },
  { t: "we learn how the work actually happens," },
  { t: "the people, the paperwork, the decisions," },
  { t: "and build the software" },
  { t: "around it.", c: "em", glue: true },
];

const PILLARS = [
  {
    title: "We understand the problem.",
    text: "Conversations with the people closest to the work come before any screen. The brief is where we start; how the job really gets done is the specification.",
  },
  {
    title: "We build it properly.",
    text: "Websites, web and mobile apps and custom systems, engineered to be maintained and extended, not just demoed.",
  },
  {
    title: "We help you move forward.",
    text: "Launch is the beginning: onboarding, support and improvements guided by how people actually use the product.",
  },
];

export default function Statement() {
  const site = useCmsSite();
  return (
    <section className="section statement" aria-labelledby="statement-title">
      <div className="statement__bg" aria-hidden="true" />
      <div className="wrap">
        <div className="statement__grid">
          <div className="statement__railwrap">
            <aside className="statement__rail">
              <Reveal>
                <Eyebrow index="01">Approach</Eyebrow>
              </Reveal>
              <span className="statement__read" aria-hidden="true">
                <span />
              </span>
              <Reveal delay={2} as="p" className="statement__tag">
                {site.tagline}
              </Reveal>
            </aside>
          </div>

          <ScrollWords phrases={PHRASES} className="statement__text" id="statement-title" sectionSelector=".statement" />

          <Reveal as="p" className="statement__sub">
            How we work
          </Reveal>
          <ol className="pillars">
            {PILLARS.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i} className="pillars__item">
                <span className="pillars__n">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
