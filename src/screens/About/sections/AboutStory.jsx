import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "../AboutMotion";

const STATEMENT =
  "Every business runs on habits: the register at the front desk, the spreadsheet only one person understands, the group chat that holds the real status. We start there, not with a feature list.";

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <span className="ab-word">
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </span>
  );
}

export default function AboutStory() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = STATEMENT.split(" ");

  return (
    <section className="ab-section ab-story" aria-labelledby="ab-story-title">
      <div className="ab-wrap ab-story-grid">
        <div className="ab-side">
          <p className="ab-kicker">
            <span>01</span> Our story
          </p>
        </div>
        <div className="ab-story-main">
          <h2 id="ab-story-title" className="ab-sr">
            Our story
          </h2>
          <p className="ab-statement" ref={ref}>
            {reduce
              ? STATEMENT
              : words.map((w, i) => (
                  <Word
                    key={i}
                    progress={scrollYProgress}
                    range={[i / words.length, Math.min(1, (i + 2) / words.length)]}
                  >
                    {w}
                  </Word>
                ))}
          </p>

          <div className="ab-story-cols">
            <Reveal as="p">
              AiMantra is a software development company in Gurugram. We build websites, web
              applications, mobile apps and custom software, but what we really deliver is clarity:
              the moment a team stops chasing information and starts working with it.
            </Reveal>
            <Reveal as="p" delay={0.12}>
              That's why our projects look so different from one another. An Ayurveda platform where
              people consult doctors and follow diet and yoga plans. A tender-intelligence workspace for
              infrastructure contractors. HR, business-development and reporting portals that teams sign
              into every morning. Different industries, one method: understand the work, then build
              software that fits it.
            </Reveal>
          </div>

          <Reveal className="ab-story-pillars" delay={0.1}>
            {[
              ["We understand", "business problems"],
              ["We build", "high-quality digital products"],
              ["We help", "businesses move forward"],
            ].map(([a, b], i) => (
              <div key={a} className="ab-pillar">
                <span className="ab-pillar-n">0{i + 1}</span>
                <p>
                  <strong>{a}</strong> {b}.
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
