import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { LineHeading, Reveal, EASE } from "../AboutMotion";
import { PRINCIPLES } from "../aboutData";

export default function AboutPhilosophy() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section className="ab-section ab-philo" aria-labelledby="ab-philo-title">
      <div className="ab-wrap ab-philo-grid">
        <div className="ab-philo-aside">
          <p className="ab-kicker">
            <span>02</span> Our philosophy
          </p>
          <LineHeading
            id="ab-philo-title"
            className="ab-h2"
            lines={["Four beliefs", <>behind every <em className="ab-serif">line</em></>, "of code."]}
          />
          <div className="ab-philo-num" aria-hidden="true">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={active}
                initial={reduce ? false : { y: "60%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={reduce ? undefined : { y: "-60%", opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <HollowNum n={PRINCIPLES[active].n} />
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <ol className="ab-principles">
          {PRINCIPLES.map((p, i) => (
            <Principle key={p.n} p={p} i={i} active={active === i} onActive={setActive} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function HollowNum({ n }) {
  return <span className="ab-philo-figure">{n}</span>;
}

function Principle({ p, i, active, onActive }) {
  const ref = useRef(null);
  const centered = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (centered) onActive(i);
  }, [centered, i, onActive]);
  return (
    <li ref={ref} className={`ab-principle ${active ? "is-active" : ""}`} onMouseEnter={() => onActive(i)}>
      <Reveal className="ab-principle-in" delay={0.04}>
        <span className="ab-principle-n">{p.n}</span>
        <div>
          <p className="ab-principle-area">{p.area}</p>
          <h3 className="ab-principle-key">{p.key}</h3>
          <p className="ab-principle-text">{p.text}</p>
        </div>
      </Reveal>
    </li>
  );
}
