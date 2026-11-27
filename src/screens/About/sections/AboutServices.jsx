import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus, ArrowUpRight } from "lucide-react";
import { BrowserFrame, LineHeading, PhoneFrame, Reveal, EASE } from "../AboutMotion";
import { img, SERVICES } from "../aboutData";

function Visual({ v, className = "" }) {
  const image = (
    <img
      src={img(v.src)}
      alt={v.alt}
      width={v.phone ? 600 : 1600}
      height={v.phone ? 1298 : 1000}
      loading="lazy"
      decoding="async"
    />
  );
  return (
    <div className={`ab-svc-visual ${v.phone ? "is-phone" : ""} ${className}`}>
      {v.phone ? <PhoneFrame>{image}</PhoneFrame> : <BrowserFrame url={v.url}>{image}</BrowserFrame>}
      <p className="ab-svc-caption">{v.caption}</p>
    </div>
  );
}

export default function AboutServices() {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();
  const gridRef = useRef(null);
  const openRef = useRef(0);
  const active = SERVICES[open];

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    const node = gridRef.current;
    if (!node || reduce) return undefined;
    const wide = window.matchMedia("(min-width: 1081px)");
    let locked = false;
    let timer = 0;
    let touchStart = 0;

    const inRange = () => {
      if (!wide.matches) return false;
      const rect = node.getBoundingClientRect();
      return rect.top < 180 && rect.bottom > window.innerHeight * 0.55;
    };

    const advance = (dir) => {
      if (!inRange()) return false;
      const index = openRef.current;
      if (dir > 0 && index >= SERVICES.length - 1) return false;
      if (dir < 0 && index <= 0) return false;
      if (locked) return true;
      locked = true;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        locked = false;
      }, 680);
      const next = index + dir;
      openRef.current = next;
      setOpen(next);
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

  const scrollTo = (e, href) => {
    const el = document.querySelector(href);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const select = (index) => setOpen(index);

  return (
    <section className="ab-section ab-services" id="ab-services" aria-labelledby="ab-svc-title">
      <div className="ab-wrap">
        <div className="ab-section-head">
          <p className="ab-kicker">
            <span>03</span> What we do
          </p>
          <LineHeading
            id="ab-svc-title"
            className="ab-h2"
            lines={["Four ways we move", <>a business <em className="ab-serif">forward.</em></>]}
          />
          <Reveal as="p" className="ab-section-intro" delay={0.1}>
            One team across strategy, design and engineering, so nothing gets lost between the idea and
            the product your customers use.
          </Reveal>
        </div>

        <div className="ab-svc-grid" ref={gridRef}>
          <ul className="ab-svc-list">
            {SERVICES.map((s, i) => {
              const isOpen = open === i;
              return (
                <li key={s.id} className={`ab-svc ${isOpen ? "is-open" : ""}`}>
                  <h3 className="ab-svc-h">
                    <button
                      type="button"
                      id={`ab-svc-btn-${s.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`ab-svc-panel-${s.id}`}
                      onClick={() => select(i)}
                      className="ab-svc-btn"
                    >
                      <span className="ab-svc-n">0{i + 1}</span>
                      <span className="ab-svc-titles">
                        <span className="ab-svc-title">{s.title}</span>
                        <span className="ab-svc-short">{s.short}</span>
                      </span>
                      <span className="ab-svc-icon" aria-hidden="true">
                        <Plus size={18} />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`ab-svc-panel-${s.id}`}
                        role="region"
                        aria-labelledby={`ab-svc-btn-${s.id}`}
                        className="ab-svc-panel"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.55, ease: EASE }}
                      >
                        <div className="ab-svc-panel-in">
                          <p className="ab-svc-text">{s.text}</p>
                          <p className="ab-svc-label">Typical builds</p>
                          <ul className="ab-svc-builds">
                            {s.builds.map((b) => (
                              <li key={b}>{b}</li>
                            ))}
                          </ul>
                          <a className="ab-svc-seen" href={s.seen.href} onClick={(e) => scrollTo(e, s.seen.href)}>
                            See it in {s.seen.label}
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </a>
                          <Visual v={s.visual} className="ab-svc-visual-inline" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          <div className="ab-svc-stage" aria-hidden="true">
            <div className="ab-svc-stage-in">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  initial={reduce ? false : { opacity: 0, clipPath: "inset(0% 0% 100% 0% round 16px)" }}
                  animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 16px)" }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  <Visual v={active.visual} />
                </motion.div>
              </AnimatePresence>
              <div className="ab-svc-stage-meta">
                <span>0{open + 1}</span>
                <span className="ab-svc-stage-bar">
                  <i style={{ transform: `scaleX(${(open + 1) / SERVICES.length})` }} />
                </span>
                <span>0{SERVICES.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
