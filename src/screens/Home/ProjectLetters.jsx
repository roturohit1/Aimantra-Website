import { useCallback, useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";
import { Eyebrow } from "../../ui/kit";
import Reveal from "../../ui/Reveal";
import { prefersReducedMotion } from "../../ui/observe";
import { SERVICES } from "../../data/company";
import { byId } from "../../data/work";
import { Link } from "../../navigation";
import "./flip.css";

const pub = (p) => `${process.env.PUBLIC_URL || ""}${p}`;

/**
 * Homepage "Our projects": eight letter cards spelling A I M A N T R A.
 * Five backs are real live products from src/data/work.js; the last three are
 * brand cards built only from copy that already exists on the site.
 */
const CARDS = [
  { letter: "A", kind: "project", projectId: "ayurmuni" },
  { letter: "I", kind: "project", projectId: "consultai" },
  { letter: "M", kind: "project", projectId: "hrms" },
  { letter: "A", kind: "project", projectId: "bd" },
  { letter: "N", kind: "project", projectId: "dpr" },
  {
    letter: "T",
    kind: "brand",
    id: "services",
    kicker: "What we do",
    title: "Four services, one method.",
    list: SERVICES.map((s) => s.title),
    link: { to: "/services", label: "All services" },
  },
  {
    letter: "R",
    kind: "brand",
    id: "projects",
    kicker: "Selected work",
    title: "Real products, in use today.",
    text: "Five platforms we designed and built are live right now.",
    link: { to: "/projects", label: "All projects" },
  },
  {
    letter: "A",
    kind: "brand",
    id: "contact",
    kicker: "Contact",
    title: "Start a conversation",
    text: "Tell us a little about the project.",
    link: { to: "/contact", label: "Start a project" },
  },
];

const finePointer = () =>
  typeof window !== "undefined" && !!window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;

function ArrowGlyph() {
  return (
    <svg className="fc__arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BackLink({ to, children, tabIndex }) {
  const external = /^https?:/i.test(to);
  const props = { className: "fc__view", tabIndex };
  if (external) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
        <ArrowGlyph />
      </a>
    );
  }
  return (
    <Link to={to} {...props}>
      {children}
      <ArrowGlyph />
    </Link>
  );
}

function FlipCard({ card, index }) {
  const [pinned, setPinned] = useState(false);
  const [hover, setHover] = useState(false);
  const down = useRef(null);
  const suppressClick = useRef(false);
  const frontBtn = useRef(null);
  const backBtn = useRef(null);
  const backRef = useRef(null);
  const flipped = pinned || hover;

  const project = card.kind === "project" ? byId[card.projectId] : null;
  const name = project ? project.name : card.title;
  const label = `Letter ${card.letter}: ${flipped ? "hide" : "show"} ${name}`;

  const toggle = useCallback(() => setPinned((v) => !v), []);

  // Keep keyboard focus on the visible face when the card flips.
  const wasFlipped = useRef(false);
  useEffect(() => {
    const prev = wasFlipped.current;
    wasFlipped.current = flipped;
    if (prev === flipped) return;
    const active = document.activeElement;
    if (!prev && flipped && active === frontBtn.current) {
      backBtn.current?.focus({ preventScroll: true });
    } else if (prev && !flipped && backRef.current?.contains(active)) {
      frontBtn.current?.focus({ preventScroll: true });
    }
  }, [flipped]);

  const onPointerDown = (e) => {
    down.current = { x: e.clientX, y: e.clientY, type: e.pointerType };
  };
  const onPointerUp = (e) => {
    const d = down.current;
    down.current = null;
    if (!d || d.type === "mouse") return; // mouse uses click; hover previews
    // The synthetic click that follows a touch may land on the other face once
    // the card has turned, so the guard is released on a timer, not by that click.
    suppressClick.current = true;
    window.setTimeout(() => {
      suppressClick.current = false;
    }, 450);
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 10) return; // a scroll/swipe, not a tap
    toggle();
  };
  const onPointerCancel = () => {
    down.current = null; // the browser took the gesture for scrolling
  };
  const onClick = (e) => {
    if (suppressClick.current) {
      suppressClick.current = false;
      e.preventDefault();
      return;
    }
    toggle(); // mouse click or keyboard (Enter / Space)
  };
  const onPointerEnter = (e) => {
    if (e.pointerType === "mouse" && finePointer()) setHover(true);
  };
  const onPointerLeave = (e) => {
    if (e.pointerType === "mouse") setHover(false);
    down.current = null;
  };

  const toggleProps = {
    type: "button",
    "aria-pressed": flipped,
    onPointerDown,
    onPointerUp,
    onPointerCancel,
    onClick,
  };

  const projectTo = project ? project.caseStudy || `/projects#${project.id}` : null;

  return (
    <li className="fc-slot" style={{ "--i": index }}>
      {/* Reveal wraps only the entrance; scroll depth + 3D live on descendants.
          Kept flat so hit-testing on the flipped back stays reliable. */}
      <div className="fc-depth" data-rv style={{ "--d": Math.min(index, 7) }}>
        <div
          className={`fc fc--v${(index % 4) + 1}${index % 2 ? " fc--alt" : ""}${flipped ? " is-flipped" : ""}`}
          onPointerEnter={onPointerEnter}
          onPointerLeave={onPointerLeave}
        >
          <div className="fc__inner">
            {/* Front: the letter */}
            <div className="fc__face fc__front" aria-hidden={flipped}>
              <button
                ref={frontBtn}
                className="fc__hit"
                aria-label={label}
                tabIndex={flipped ? -1 : 0}
                {...toggleProps}
              >
                <span className="fc__letter" aria-hidden="true">
                  {card.letter}
                </span>
                <span className="fc__hint" aria-hidden="true">
                  <RefreshCw size={13} strokeWidth={1.8} />
                </span>
                <span className="fc__idx" aria-hidden="true">
                  0{index + 1}
                </span>
              </button>
            </div>

            {/* Back: a real project or a brand card */}
            <div ref={backRef} className="fc__face fc__back" aria-hidden={!flipped}>
              <button
                ref={backBtn}
                className="fc__hit fc__hit--back"
                aria-label={label}
                tabIndex={flipped ? 0 : -1}
                {...toggleProps}
              />
              {project ? (
                <div className="fc__content">
                  <div className="fc__shot">
                    <img
                      src={pub(project.desktop)}
                      alt={project.alt}
                      width={project.id === "dpr" ? 750 : 1600}
                      height={project.id === "dpr" ? 670 : 1000}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="fc__body">
                    <p className="fc__kicker">{project.sector}</p>
                    <h3 className="fc__name">{project.name}</h3>
                    <p className="fc__text">{project.summary}</p>
                    <BackLink to={projectTo} tabIndex={flipped ? 0 : -1}>
                      View project
                    </BackLink>
                  </div>
                </div>
              ) : (
                <div className="fc__content fc__content--brand">
                  <div className="fc__brandtop">
                    <picture>
                      <source type="image/webp" srcSet={pub("/logo-mark.webp")} />
                      <img src={pub("/logo-mark.png")} alt="" width="218" height="218" loading="lazy" decoding="async" />
                    </picture>
                  </div>
                  <div className="fc__body">
                    <p className="fc__kicker">{card.kicker}</p>
                    <h3 className="fc__name">{card.title}</h3>
                    {card.list ? (
                      <ul className="fc__list">
                        {card.list.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="fc__text">{card.text}</p>
                    )}
                    <BackLink to={card.link.to} tabIndex={flipped ? 0 : -1}>
                      {card.link.label}
                    </BackLink>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function ProjectLetters({ index = "04" }) {
  const section = useRef(null);

  // Scroll depth: --sp runs from -1 (section entering from below) to 1 (leaving above).
  useEffect(() => {
    const el = section.current;
    if (!el || prefersReducedMotion()) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const p = (vh - r.top) / (vh + r.height); // 0..1 across the pass
      const sp = Math.max(-1, Math.min(1, (p - 0.5) * 2));
      el.style.setProperty("--sp", sp.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="industries"
      ref={section}
      className="section projects-letters tone-paper2"
      aria-labelledby="projects-letters-title"
    >
      <div className="wrap">
        <header className="shead pl__head">
          <Reveal className="shead__label">
            <Eyebrow index={index}>Our projects</Eyebrow>
          </Reveal>
          <Reveal delay={1} className="shead__title">
            <h2 id="projects-letters-title" className="t-h2">
              Building Digital Excellence
            </h2>
          </Reveal>
          <Reveal delay={2} className="shead__aside">
            <p>From ideas to impact — explore our journey through innovation.</p>
          </Reveal>
        </header>

        <ul className="fc-grid" aria-label="AIMANTRA letter cards">
          {CARDS.map((card, i) => (
            <FlipCard key={`${card.letter}-${i}`} card={card} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
