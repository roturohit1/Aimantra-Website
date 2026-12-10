import { useEffect, useId, useRef, useState } from "react";
import { pub } from "./Media";
import { prefersReducedMotion } from "./observe";

const INTERVAL = 5000;

/**
 * One browser frame that holds several product screens. Small labelled tabs
 * switch between them; they auto-advance gently unless the visitor hovers or
 * focuses the frame, is off-screen, or has asked for reduced motion.
 * All screens share one frame ratio and use object-fit: contain (no cropping).
 */
export default function ScreenSwitcher({ url, screens, ratio, light = true, label, className = "" }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(true);
  const rootRef = useRef(null);
  const tabRefs = useRef([]);
  const uid = useId();
  const count = screens.length;

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return undefined;
    const sync = () => setReduced(mq.matches || prefersReducedMotion());
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const auto = count > 1 && !paused && !reduced && inView;

  useEffect(() => {
    if (!auto) return undefined;
    const t = setTimeout(() => setActive((i) => (i + 1) % count), INTERVAL);
    return () => clearTimeout(t);
  }, [auto, active, count]);

  const pick = (i, focus = false) => {
    setActive((i + count) % count);
    if (focus) tabRefs.current[(i + count) % count]?.focus();
  };

  const onKeyDown = (e) => {
    const keys = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: count - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    pick(keys[e.key], true);
  };

  return (
    <figure
      ref={rootRef}
      className={`frame frame--switch ${light ? "frame--light" : ""} ${className}`.trim()}
      style={{ margin: 0 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      <div className="frame__bar" aria-hidden="true">
        <span className="frame__dots">
          <i />
          <i />
          <i />
        </span>
        {url && <span className="frame__url">{url}</span>}
        <span style={{ width: 39 }} />
      </div>
      <div className="frame__media frame__slides" data-fit="contain" style={{ ["--frame-ar"]: ratio }}>
        {screens.map((s, i) => (
          <img
            key={s.src}
            id={`${uid}-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`${uid}-tab-${i}`}
            aria-hidden={i === active ? undefined : "true"}
            className={`frame__slide${i === active ? " is-active" : ""}`}
            src={pub(s.src)}
            alt={s.alt}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
          />
        ))}
      </div>
      {count > 1 && (
        <div className="frame__tabs" role="tablist" aria-label={label || "Screens"} onKeyDown={onKeyDown}>
          {screens.map((s, i) => (
            <button
              key={s.src}
              ref={(el) => (tabRefs.current[i] = el)}
              id={`${uid}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`${uid}-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              className={`frame__tab${i === active ? " is-active" : ""}`}
              onClick={() => pick(i)}
            >
              <span className="frame__tab-dot" aria-hidden="true" />
              <span>{s.tab || s.label}</span>
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
