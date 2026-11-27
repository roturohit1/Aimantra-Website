import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { LineHeading, Reveal, EASE } from "../AboutMotion";
import { PROCESS } from "../aboutData";

export default function AboutProcess() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const tabs = useRef([]);
  const stepsRef = useRef(null);
  const activeRef = useRef(0);
  const step = PROCESS[active];

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const node = stepsRef.current;
    if (!node || reduce) return undefined;
    let locked = false;
    let timer = 0;
    let touchStart = 0;

    const navOffset = () => {
      const raw = getComputedStyle(document.documentElement).getPropertyValue("--am-nav-h");
      return (parseInt(raw, 10) || 72) + 20;
    };

    const engaged = () => {
      const rect = node.getBoundingClientRect();
      return rect.top < navOffset() + 120 && rect.bottom > window.innerHeight * 0.42;
    };

    const advance = (dir) => {
      if (!engaged()) return false;
      const index = activeRef.current;
      if (dir > 0 && index >= PROCESS.length - 1) return false;
      if (dir < 0 && index <= 0) return false;
      if (locked) return true;
      locked = true;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        locked = false;
      }, 680);
      const next = index + dir;
      activeRef.current = next;
      setActive(next);
      return true;
    };

    const onWheel = (event) => {
      if (event.ctrlKey || Math.abs(event.deltaY) < 4) return;
      if (!advance(event.deltaY > 0 ? 1 : -1)) return;
      event.preventDefault();
    };

    const onTouchStart = (event) => {
      touchStart = event.touches[0]?.clientY || 0;
    };

    const onTouchMove = (event) => {
      const y = event.touches[0]?.clientY || 0;
      const delta = touchStart - y;
      if (Math.abs(delta) < 28) return;
      if (!advance(delta > 0 ? 1 : -1)) return;
      touchStart = y;
      event.preventDefault();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    node.addEventListener("touchstart", onTouchStart, { passive: true });
    node.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      node.removeEventListener("touchstart", onTouchStart);
      node.removeEventListener("touchmove", onTouchMove);
      window.clearTimeout(timer);
    };
  }, [reduce]);

  const select = (i, focus = false) => {
    const next = (i + PROCESS.length) % PROCESS.length;
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  };

  const onKey = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      select(active + 1, true);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      select(active - 1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      select(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      select(PROCESS.length - 1, true);
    }
  };

  return (
    <section className="ab-section ab-process" aria-labelledby="ab-process-title">
      <div className="ab-wrap">
        <div className="ab-section-head ab-process-head">
          <p className="ab-kicker">
            <span>05</span> Our approach
          </p>
          <LineHeading
            id="ab-process-title"
            className="ab-h2"
            lines={["From first conversation", <>to <em className="ab-serif">working</em> software.</>]}
          />
          <Reveal as="p" className="ab-section-intro" delay={0.1}>
            Five stages, one accountable team. Scroll to move from one stage to the next, or select a stage
            to see what happens, what you receive, and where you're involved.
          </Reveal>
        </div>

        <div className="ab-steps" ref={stepsRef}>
          <div className="ab-steps-bar">
          <div className="ab-steps-rail" aria-hidden="true">
            <i style={{ transform: `scaleX(${active / (PROCESS.length - 1)})` }} />
          </div>
          <div className="ab-steps-tabs" role="tablist" aria-label="Our delivery process" onKeyDown={onKey}>
            {PROCESS.map((p, i) => (
              <button
                key={p.id}
                ref={(el) => (tabs.current[i] = el)}
                type="button"
                role="tab"
                id={`ab-step-tab-${p.id}`}
                aria-selected={active === i}
                aria-controls="ab-step-panel"
                tabIndex={active === i ? 0 : -1}
                className={`ab-step ${active === i ? "is-active" : ""} ${i < active ? "is-done" : ""}`}
                onClick={() => select(i)}
              >
                <span className="ab-step-dot">{i < active ? <Check size={14} aria-hidden="true" /> : `0${i + 1}`}</span>
                <span className="ab-step-name">{p.title}</span>
              </button>
            ))}
          </div>
          </div>

          <div
            className="ab-step-panel"
            id="ab-step-panel"
            role="tabpanel"
            aria-labelledby={`ab-step-tab-${step.id}`}
            tabIndex={0}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step.id}
                className="ab-step-panel-in"
                initial={reduce ? false : { opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: -28 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <div className="ab-step-big" aria-hidden="true">
                  0{active + 1}
                </div>
                <div className="ab-step-main">
                  <p className="ab-step-stage">
                    Stage {active + 1} of {PROCESS.length} · {step.title}
                  </p>
                  <h3 className="ab-step-verb">{step.verb}</h3>
                  <p className="ab-step-text">{step.text}</p>
                </div>
                <div className="ab-step-side">
                  <p className="ab-svc-label">What you receive</p>
                  <ul className="ab-step-outputs">
                    {step.outputs.map((o) => (
                      <li key={o}>
                        <Check size={15} aria-hidden="true" />
                        {o}
                      </li>
                    ))}
                  </ul>
                  <p className="ab-svc-label">Where you're involved</p>
                  <p className="ab-step-you">{step.you}</p>
                </div>
              </motion.div>
            </AnimatePresence>
            <button
              type="button"
              className="ab-step-next"
              onClick={() => select(active + 1)}
              aria-label={
                active === PROCESS.length - 1 ? "Back to the first stage" : `Next stage: ${PROCESS[active + 1].title}`
              }
            >
              {active === PROCESS.length - 1 ? "Start again" : `Next: ${PROCESS[active + 1].title}`}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
