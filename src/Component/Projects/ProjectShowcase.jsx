import { useEffect, useRef, useState } from "react";
import { Link } from "../../navigation";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers } from "lucide-react";
import "./ProjectShowcase.css";
import PROJECTS from "./projectsData";

const INTRO_SCREENS = 0.55;
const PROJECT_SCREENS = 0.92;
const INTRO = INTRO_SCREENS / (INTRO_SCREENS + PROJECTS.length * PROJECT_SCREENS);

function clamp(v, a, b) {
  return Math.min(b, Math.max(a, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function ease(t) {
  const x = clamp(t, 0, 1);
  return 1 - (1 - x) ** 3;
}

function pad(n) {
  return String(n).padStart(2, "0");
}

const FRAME_COUNT = 7;

function projectFrames(project) {
  const frames = [];
  const seen = new Set();
  const push = (src, alt) => {
    if (!src || seen.has(src) || frames.length >= FRAME_COUNT) return;
    seen.add(src);
    frames.push({ src, alt: alt || project.alt });
  };
  (project.images || []).forEach((frame) => push(frame.src, frame.alt));
  push(project.image, project.alt);
  while (frames.length < FRAME_COUNT) frames.push(null);
  return frames;
}

const AYURMUNI_PREVIEW_SRC = `${process.env.PUBLIC_URL || ""}/ayurmuni-preview/index.html`;

function AyurMuniHomePreview({ title }) {
  return (
    <div className="psc-home">
      <iframe
        className="psc-home-frame"
        src={AYURMUNI_PREVIEW_SRC}
        title={title}
        loading="eager"
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin"
      />
    </div>
  );
}

function CardMedia({ project, index, home = false }) {
  if (home) {
    return <AyurMuniHomePreview title={`${project.name} homepage preview`} />;
  }
  const frames = projectFrames(project);
  return (
    <div className="psc-media">
      <div className="psc-frames is-many">
        {frames.map((frame, frameIndex) => (
          <figure
            key={frame ? frame.src : `empty-${project.id}-${frameIndex}`}
            className={`psc-frame${frameIndex === 0 ? " is-lead" : ""}${frame ? "" : " is-empty"}`}
          >
            {frame ? (
              <img
                src={frame.src}
                alt={frame.alt}
                width={1600}
                height={1000}
                decoding="async"
                loading={index === 0 && frameIndex === 0 ? "eager" : "lazy"}
                draggable="false"
              />
            ) : (
              <span className="psc-frame-empty" aria-hidden="true" />
            )}
          </figure>
        ))}
      </div>
    </div>
  );
}

function activation(p, i, n) {
  const usable = 1 - INTRO;
  const slot = usable / n;
  const enter = slot * 0.36;
  const a = INTRO + i * slot;
  const b = a + enter;
  const c = i === n - 1 ? 1 : a + slot;
  const d = i === n - 1 ? 1 : Math.min(1, c + enter);
  if (p <= a) return 0;
  if (p < b) return ease((p - a) / (b - a));
  if (p <= c) return 1;
  if (d <= c || p >= d) return i === n - 1 ? 1 : 0;
  return 1 - ease((p - c) / (d - c));
}

function winnerAt(p, n) {
  let winner = 0;
  let winnerF = -1;
  for (let i = 0; i < n; i += 1) {
    const f = activation(p, i, n);
    const tie = Math.abs(f - winnerF) <= 0.0001;
    if (f > winnerF + 0.0001 || (tie && f > 0 && i > winner)) {
      winner = i;
      winnerF = f;
    }
  }
  return { winner, winnerF };
}

function readLayout(width, height) {
  const gap = width < 1280 ? 20 : 24;
  let baseW = width >= 1180 ? Math.round(clamp(width * 0.38, 420, 560)) : Math.round(clamp(width * 0.58, 300, 460));
  let baseH = Math.round(clamp(baseW * 0.62, 280, 360));
  if (baseW > width - 24) baseW = Math.max(280, width - 24);
  if (baseH > height - 16) baseH = Math.max(240, height - 16);
  const expandedH = Math.max(baseH, height);
  const expandedW = width;
  return {
    baseW,
    baseH,
    expandedW,
    expandedH,
    stepX: baseW + gap,
    stageW: width,
    stageH: height,
  };
}

function wrapDelta(index, focus, count) {
  let delta = index - focus;
  delta = ((delta % count) + count) % count;
  if (delta > count / 2) delta -= count;
  return delta;
}

function computeCard(p, i, layout, focus = 0) {
  const n = PROJECTS.length;
  const f = activation(p, i, n);
  const { winnerF } = winnerAt(p, n);
  const mid = (n - 1) / 2;
  const sign = Math.sign(i - mid) || -1;
  const restingX = wrapDelta(i, focus, n) * layout.stepX;
  const behind = clamp(winnerF - f, 0, 1);
  const w = p <= INTRO ? layout.baseW : lerp(layout.baseW, layout.expandedW, f);
  const xFocus = w / 2 - (layout.stageW || 0) / 2;
  const x = p <= INTRO ? restingX : lerp(restingX, xFocus, f) + sign * behind * layout.stepX * 1.2;
  const restY = Math.max(0, (layout.stageH - layout.baseH) * 0.42);
  const openY = Math.max(0, (layout.stageH - layout.expandedH) * 0.5);
  const y = p <= INTRO ? restY : lerp(restY, openY, f);
  const opacity = p <= INTRO ? 1 : clamp(1 - Math.pow(behind, 0.55) * 1.15, 0, 1);
  return {
    x,
    y,
    width: w,
    height: p <= INTRO ? layout.baseH : lerp(layout.baseH, layout.expandedH, f),
    radius: 22,
    opacity,
    z: Math.round(8 + f * 40 + i),
    pointerEvents: opacity < 0.18 ? "none" : "auto",
    scale: 1,
    rotate: 0,
    blur: p <= INTRO ? 0 : behind * 2.2,
  };
}

function sectionHeight() {
  const vh = window.innerHeight || 800;
  return Math.round((1 + INTRO_SCREENS + PROJECTS.length * PROJECT_SCREENS) * vh);
}

function projectHold(index) {
  const usable = 1 - INTRO;
  const slot = usable / PROJECTS.length;
  const enter = slot * 0.36;
  const a = INTRO + index * slot;
  if (index === PROJECTS.length - 1) {
    return Math.min(0.98, a + enter + (1 - (a + enter)) * 0.4);
  }
  return a + enter + (slot - enter) * 0.45;
}

function scrollToProject(el, index) {
  if (!el) return;
  const start = window.scrollY + el.getBoundingClientRect().top;
  const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: start + scrollable * projectHold(index),
    behavior: reduce ? "auto" : "smooth",
  });
}

function useMaxWidth(px) {
  const query = `(max-width: ${px}px)`;
  const [match, setMatch] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatch(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return match;
}

function ProjectRail({ active }) {
  const project = active >= 0 ? PROJECTS[active] : null;
  return (
    <div className="psc-rail" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        {project && (
          <motion.p
            key={project.id}
            className="psc-rail-current"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {project.name}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectLink({ project, className, tabIndex, children }) {
  const content = (
    <>
      {children}
      <ArrowUpRight size={15} aria-hidden="true" />
      {project.external && <span className="sr-only"> (opens in a new tab)</span>}
      {project.demo && <span className="sr-only"> (demonstration preview)</span>}
    </>
  );
  if (!project.href) {
    return (
      <button type="button" className={className} tabIndex={tabIndex}>
        {content}
      </button>
    );
  }
  if (project.external) {
    return (
      <a
        className={className}
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={tabIndex}
      >
        {content}
      </a>
    );
  }
  return (
    <Link className={className} to={project.href} tabIndex={tabIndex}>
      {content}
    </Link>
  );
}

function ShowcaseHeading({ id = "psc-title", compact = false }) {
  return (
    <header className={`psc-head${compact ? " is-compact" : ""}`}>
      <span className="eyebrow">
        <Layers size={12} aria-hidden="true" />
        Our work
      </span>
      <h2 id={id} className="section-title psc-title">
        Products We've <span className="psc-accent">Built</span>
      </h2>
      {!compact && (
        <p className="section-lead psc-lead">
          Intelligent systems and digital platforms — from enterprise tools to
          AI-powered products — all shipped to production.
        </p>
      )}
    </header>
  );
}

function useCardMotion(progress, tick, index, layoutRef, carousel) {
  const derived = useTransform([progress, tick, carousel], ([p, , focus]) =>
    computeCard(p, index, layoutRef.current, focus)
  );
  return {
    x: useTransform(derived, (v) => `calc(-50% + ${v.x}px)`),
    y: useTransform(derived, (v) => v.y),
    width: useTransform(derived, (v) => v.width),
    height: useTransform(derived, (v) => v.height),
    radius: useTransform(derived, (v) => v.radius),
    opacity: useTransform(derived, (v) => v.opacity),
    zIndex: useTransform(derived, (v) => v.z),
    pointerEvents: useTransform(derived, (v) => v.pointerEvents),
    scale: useTransform(derived, (v) => v.scale),
    rotate: useTransform(derived, (v) => v.rotate),
    filter: useTransform(derived, (v) => (v.blur < 0.08 ? "none" : `blur(${v.blur.toFixed(2)}px)`)),
  };
}

function CardInfo({ project, index, tabIndex }) {
  return (
    <div className="psc-panel">
      <div className="psc-copy">
        <div className="psc-kicker">
          <span className="psc-num">{pad(index + 1)}</span>
          <span className="psc-mark" aria-hidden="true" />
          <span className="psc-cat">{project.category}</span>
        </div>
        <h3 id={`psc-name-${project.id}`} className="psc-name">
          {project.name}
        </h3>
        <p className="psc-desc">{project.description}</p>
      </div>
      <ProjectLink project={project} className="psc-arrow" tabIndex={tabIndex}>
        <span className="sr-only">View {project.name}</span>
      </ProjectLink>
    </div>
  );
}

function ProjectPager({ active, onSelect, loop = false }) {
  const last = PROJECTS.length - 1;
  const current = active < 0 ? 0 : active;
  const prev = current <= 0 ? (loop ? last : -1) : current - 1;
  const next = current >= last ? (loop ? 0 : -1) : current + 1;
  return (
    <div className="psc-pager">
      <button
        type="button"
        className="psc-page-btn"
        aria-label="Previous project"
        disabled={prev < 0}
        onClick={() => onSelect(prev)}
      >
        <ChevronLeft size={16} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="psc-page-btn"
        aria-label="Next project"
        disabled={next < 0}
        onClick={() => onSelect(next)}
      >
        <ChevronRight size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

function DesktopCard({ project, index, progress, tick, layoutRef, carousel, active, onSelect, livePreview }) {
  const motionStyle = useCardMotion(progress, tick, index, layoutRef, carousel);
  return (
    <motion.article
      className={`psc-card${active === index ? " is-active" : ""}${livePreview && project.id === "ayurmuni" ? " is-live-home" : ""}`}
      style={{
        x: motionStyle.x,
        y: motionStyle.y,
        width: motionStyle.width,
        height: motionStyle.height,
        opacity: motionStyle.opacity,
        zIndex: motionStyle.zIndex,
        scale: motionStyle.scale,
        rotate: motionStyle.rotate,
        filter: motionStyle.filter,
        borderRadius: motionStyle.radius,
        pointerEvents: motionStyle.pointerEvents,
      }}
      aria-labelledby={`psc-name-${project.id}`}
      aria-hidden={active >= 0 && active !== index ? true : undefined}
      onClick={(event) => {
        if (event.target.closest("a, button")) return;
        if (active !== index) onSelect();
      }}
    >
      <div className="psc-card-inner">
        <CardMedia project={project} index={index} home={livePreview && project.id === "ayurmuni"} />
        <CardInfo project={project} index={index} tabIndex={active < 0 || active === index ? 0 : -1} />
      </div>
    </motion.article>
  );
}

function DesktopShowcase({ livePreview = false, expandOnScroll = true }) {
  const wrapRef = useRef(null);
  const stageRef = useRef(null);
  const layoutRef = useRef(readLayout(1184, 560));
  const tick = useMotionValue(0);
  const carousel = useMotionValue(0);
  const still = useMotionValue(0);
  const [spot, setSpot] = useState(0);
  const pausedRef = useRef(false);
  const engagedRef = useRef(false);
  const resumeRef = useRef(0);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });
  const progress = expandOnScroll ? scrollYProgress : still;
  const [active, setActive] = useState(-1);
  const activeRef = useRef(-1);
  const [height, setHeight] = useState(2400);
  const leadOpacity = useTransform(progress, [0, INTRO * 0.45, INTRO], [1, 1, 0]);
  const leadMax = useTransform(progress, [0, INTRO], [120, 0]);
  const hintOpacity = useTransform(progress, [0, INTRO * 0.7, INTRO], [1, 1, 0]);
  const glowX = useTransform(progress, [0, 1], ["0%", "72%"]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!expandOnScroll) return;
    const next = p <= INTRO ? -1 : winnerAt(p, PROJECTS.length).winner;
    const engaged = p <= INTRO ? -1 : winnerAt(p, PROJECTS.length).winnerF > 0.05 ? next : -1;
    engagedRef.current = p > INTRO;
    if (engaged !== activeRef.current) {
      activeRef.current = engaged;
      setActive(engaged);
    }
  });

  const stepCarousel = (index) => {
    const count = PROJECTS.length;
    const next = ((index % count) + count) % count;
    const current = carousel.get();
    const base = ((current % count) + count) % count;
    let delta = next - base;
    if (delta > count / 2) delta -= count;
    if (delta < -count / 2) delta += count;
    pausedRef.current = true;
    window.clearTimeout(resumeRef.current);
    animate(carousel, current + delta, { duration: 0.7, ease: [0.22, 1, 0.36, 1] });
    setSpot(next);
    resumeRef.current = window.setTimeout(() => {
      pausedRef.current = false;
    }, 7000);
  };

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return undefined;
    let timer = 0;
    let moving = false;
    let visible = false;

    const schedule = (delay) => {
      window.clearTimeout(timer);
      if (!visible) return;
      timer = window.setTimeout(advance, delay);
    };

    const advance = () => {
      if (!visible || moving || pausedRef.current || engagedRef.current || document.hidden) {
        schedule(1200);
        return;
      }
      const count = PROJECTS.length;
      const current = carousel.get();
      const base = Math.round(((current % count) + count) % count) % count;
      moving = true;
      setSpot((base + 1) % count);
      const run = animate(carousel, current + 1, { duration: 0.85, ease: [0.22, 1, 0.36, 1] });
      const finish = () => {
        const wrapped = ((carousel.get() % count) + count) % count;
        if (Math.abs(carousel.get() - wrapped) > 0.001) carousel.set(wrapped);
        moving = false;
        schedule(3200);
      };
      if (run && typeof run.then === "function") run.then(finish);
      else window.setTimeout(finish, 900);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule(1800);
      else window.clearTimeout(timer);
    }, { threshold: 0.15 });
    observer.observe(node);
    const onHide = () => {
      if (document.hidden) window.clearTimeout(timer);
      else if (visible) schedule(1800);
    };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      window.clearTimeout(resumeRef.current);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, [carousel]);

  useEffect(() => {
    const measure = () => {
      const node = stageRef.current;
      const width = node?.clientWidth || window.innerWidth - 96;
      const heightBox = node?.clientHeight || window.innerHeight - 240;
      if (width < 40 || heightBox < 40) return;
      layoutRef.current = readLayout(width, heightBox);
      tick.set(tick.get() + 1);
      setHeight(sectionHeight());
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (stageRef.current) observer.observe(stageRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [tick]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !expandOnScroll) return undefined;
    let gestureUsed = false;
    let idleTimer = 0;
    let animating = false;

    const go = (top) => {
      animating = true;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
      window.setTimeout(() => {
        animating = false;
      }, reduce ? 0 : 880);
    };

    const onWheel = (event) => {
      if (event.ctrlKey || event.deltaY === 0) return;
      const dir = event.deltaY > 0 ? 1 : -1;
      const rect = el.getBoundingClientRect();
      const pinned = rect.top <= 4 && rect.bottom >= window.innerHeight - 4;
      if (!pinned) return;

      const index = activeRef.current;
      const last = PROJECTS.length - 1;
      if (dir < 0 && index < 0) return;
      if (dir > 0 && index >= last) return;

      event.preventDefault();
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        gestureUsed = false;
      }, 260);
      if (gestureUsed || animating) return;
      gestureUsed = true;

      const start = window.scrollY + rect.top;
      const next = index < 0 ? 0 : index + dir;
      if (next < 0) {
        go(Math.max(0, start - 2));
        return;
      }
      const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
      go(start + scrollable * projectHold(next));
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.clearTimeout(idleTimer);
    };
  }, [expandOnScroll]);

  const jumpTo = (event, id, fallback) => {
    event.preventDefault();
    const target = document.getElementById(id);
    const wrap = wrapRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--am-nav-h"), 10) || 72;
    const top = target
      ? target.getBoundingClientRect().top + window.scrollY - nav
      : fallback(wrap);
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div ref={wrapRef} className={`psc-wrap${expandOnScroll ? "" : " is-browse"}`} style={expandOnScroll ? { height } : undefined}>
      <div className="psc-sticky">
        <motion.div className="psc-glow" aria-hidden="true" style={{ left: glowX }} />
        <div className="psc-head">
          <div className="psc-head-top">
            <span className="eyebrow">
              <Layers size={12} aria-hidden="true" />
              Our work
            </span>
            <div className="psc-tools">
              <ProjectPager
                active={active < 0 ? spot : active}
                loop={active < 0}
                onSelect={(index) => {
                  if (!expandOnScroll || activeRef.current < 0) stepCarousel(index);
                  else scrollToProject(wrapRef.current, index);
                }}
              />
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={active < 0 ? `spot-${spot}` : active}
                  className="psc-count"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                >
                  {`${pad((active < 0 ? spot : active) + 1)} / ${pad(PROJECTS.length)}`}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
          <h2 id="psc-title" className="section-title psc-title">
            Products We've <span className="psc-accent">Built</span>
          </h2>
          <motion.p className="section-lead psc-lead" style={{ opacity: leadOpacity, maxHeight: leadMax }}>
            Intelligent systems and digital platforms — from enterprise tools to
            AI-powered products — all shipped to production.
          </motion.p>
        </div>

        <div
          ref={stageRef}
          className={`psc-stage${active < 0 ? " is-intro" : " is-focus"}`}
        >
          {PROJECTS.map((project, index) => (
            <DesktopCard
              key={project.id}
              project={project}
              index={index}
              progress={progress}
              tick={tick}
              layoutRef={layoutRef}
              carousel={carousel}
              active={active}
              livePreview={livePreview}
              onSelect={() => {
                if (expandOnScroll) scrollToProject(wrapRef.current, index);
                else stepCarousel(index);
              }}
            />
          ))}
        </div>

        <div className="psc-foot">
          {expandOnScroll && (
            <motion.p className="psc-hint" style={{ opacity: hintOpacity }}>
              Scroll to enter each product
            </motion.p>
          )}
          <div className="psc-foot-row">
            <ProjectRail active={active} />
            <div className="psc-jumps">
              <a
                className="psc-skip"
                href="#about"
                onClick={(event) => jumpTo(event, "about", () => 0)}
                aria-label="Back to previous section"
              >
                <span aria-hidden="true">↑</span>
              </a>
              <a
                className="psc-skip"
                href="#after-products"
                onClick={(event) => jumpTo(
                  event,
                  "after-products",
                  (wrap) => (wrap ? wrap.getBoundingClientRect().bottom + window.scrollY : window.scrollY)
                )}
                aria-label="Skip products"
              >
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          {expandOnScroll && (
            <div className="psc-track" aria-hidden="true">
              <motion.span className="psc-track-fill" style={{ scaleX: scrollYProgress, transformOrigin: "left center" }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function mobileFrame() {
  const width = Math.max(280, window.innerWidth - 32);
  const vh = window.innerHeight || 800;
  const restH = Math.round(clamp(width * 0.7, 300, 420));
  const fullH = Math.round(width * 0.625 + 168);
  const openH = Math.round(clamp(Math.max(fullH, vh * 0.82), restH + 120, Math.min(920, vh * 0.92)));
  return { restH, openH };
}

function MobileChapter({ project, index, lead = false, chapterRefs, livePreview = false, expandOnScroll = true }) {
  const ref = useRef(null);
  const layoutRef = useRef({ restH: 360, openH: 720 });
  const tick = useMotionValue(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const measure = () => {
      layoutRef.current = mobileFrame();
      tick.set(tick.get() + 1);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [tick]);

  useEffect(() => {
    if (!chapterRefs) return undefined;
    const nodes = chapterRefs.current;
    nodes[index] = ref.current;
    return () => {
      nodes[index] = null;
    };
  }, [chapterRefs, index]);

  const height = useTransform([scrollYProgress, tick], ([p]) => {
    const { restH, openH } = layoutRef.current;
    return lerp(restH, openH, ease(clamp(p / 0.42, 0, 1)));
  });
  const radius = useTransform(scrollYProgress, [0, 0.42], [22, 22]);
  const lift = useTransform(scrollYProgress, [0, 0.4], [28, 0]);
  const presence = useTransform(scrollYProgress, [0, 0.16, 0.78, 1], [0.9, 1, 1, 0.55]);
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = p > 0.16 && p < 0.92;
    if (next !== openRef.current) {
      openRef.current = next;
      setOpen(next);
    }
  });

  return (
    <article
      ref={ref}
      className={`psc-chapter${expandOnScroll ? "" : " is-browse"}`}
      style={expandOnScroll ? { height: "138vh" } : undefined}
      aria-labelledby={`psc-name-${project.id}`}
    >
      <div className="psc-chapter-sticky">
        {lead && <ShowcaseHeading compact />}
        <p className="psc-count psc-chapter-count">
          {pad(index + 1)} / {pad(PROJECTS.length)}
        </p>
        <motion.div
          className={`psc-mcard${open && expandOnScroll ? " is-active" : ""}${livePreview && project.id === "ayurmuni" ? " is-live-home" : ""}`}
          style={expandOnScroll ? { height, borderRadius: radius, y: lift, opacity: presence } : undefined}
        >
          <div className="psc-card-inner">
            <CardMedia project={project} index={index} home={livePreview && project.id === "ayurmuni"} />
            <CardInfo project={project} index={index} tabIndex={0} />
          </div>
        </motion.div>
      </div>
    </article>
  );
}

function scrollToChapter(el) {
  if (!el) return;
  const top = window.scrollY + el.getBoundingClientRect().top;
  const range = Math.max(0, el.offsetHeight - window.innerHeight);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: top + range * 0.45,
    behavior: reduce ? "auto" : "smooth",
  });
}

function MobileShowcase({ livePreview = false, expandOnScroll = true }) {
  const rootRef = useRef(null);
  const chapterRefs = useRef([]);
  const [active, setActive] = useState(0);
  const [docked, setDocked] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = rootRef.current;
      if (!root) return;
      const rootRect = root.getBoundingClientRect();
      const mark = window.innerHeight * 0.42;
      let best = 0;
      let bestDist = Infinity;
      let chapterOnScreen = false;
      chapterRefs.current.forEach((el, index) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.bottom > 180 && rect.top < window.innerHeight - 140) chapterOnScreen = true;
        const dist = Math.abs(rect.top + rect.height * 0.4 - mark);
        if (dist < bestDist) {
          bestDist = dist;
          best = index;
        }
      });
      const inView = chapterOnScreen && rootRect.bottom > 180 && rootRect.top < window.innerHeight - 140;
      setDocked((prev) => (prev === inView ? prev : inView));
      setActive((prev) => (prev === best ? prev : best));
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="psc-mobile" ref={rootRef}>
      {PROJECTS.map((project, index) => (
        <MobileChapter
          key={project.id}
          project={project}
          index={index}
          lead={index === 0}
          chapterRefs={chapterRefs}
          livePreview={livePreview}
          expandOnScroll={expandOnScroll}
        />
      ))}
      <div className={`psc-mobile-dock${docked ? " is-on" : ""}`}>
        <ProjectPager
          active={active}
          onSelect={(index) => scrollToChapter(chapterRefs.current[index])}
        />
        <ProjectRail active={active} />
      </div>
    </div>
  );
}

function StaticShowcase({ livePreview = false }) {
  return (
    <div className="psc-static">
      <ShowcaseHeading />
      <ul className="psc-grid">
        {PROJECTS.map((project, index) => (
          <li key={project.id}>
            <article
              className={`psc-static-card${livePreview && project.id === "ayurmuni" ? " is-live-home" : ""}`}
              aria-labelledby={`psc-name-${project.id}`}
            >
              <CardMedia project={project} index={index} home={livePreview && project.id === "ayurmuni"} />
              <CardInfo project={project} index={index} tabIndex={0} />
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ProjectShowcase({ livePreview = false, expandOnScroll = true }) {
  const reduce = useReducedMotion();
  const compact = useMaxWidth(899);
  return (
    <section className="psc" aria-labelledby="psc-title">
      {reduce ? (
        <StaticShowcase livePreview={livePreview} />
      ) : compact ? (
        <MobileShowcase livePreview={livePreview} expandOnScroll={expandOnScroll} />
      ) : (
        <DesktopShowcase livePreview={livePreview} expandOnScroll={expandOnScroll} />
      )}
    </section>
  );
}
