import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import {
  SiReact, SiNextdotjs, SiVuedotjs, SiAngular, SiTailwindcss,
  SiNodedotjs, SiPython, SiDjango, SiMongodb, SiPostgresql, SiFirebase,
  SiFlutter, SiAndroid, SiSwift, SiExpo,
  SiJavascript, SiTypescript, SiGit, SiDocker, SiGooglecloud,
  SiFigma, SiFramer, SiSketch, SiWebflow,
  SiTensorflow, SiPytorch, SiLangchain, SiHuggingface, SiOpencv, SiOllama,
} from "react-icons/si";

// Slightly slower auto-advance so each category can actually be read.
const INTERVAL = 4000;
const shot = (file) => `${process.env.PUBLIC_URL}/${file}`;

const categories = [
  {
    label: "UI/UX",
    kicker: "Design",
    blurb: "Interfaces shaped before a line of code — clear, calm, and easy to use.",
    color: "#0876BD",
    wash: "rgba(8,118,189,0.12)",
    border: "rgba(8,118,189,0.32)",
    techs: [
      { Icon: SiFigma, name: "Figma", desc: "Interface design" },
      { Icon: SiFramer, name: "Framer", desc: "Motion design" },
      { Icon: SiSketch, name: "Sketch", desc: "UI kits" },
      { Icon: SiWebflow, name: "Webflow", desc: "Visual build" },
    ],
    shots: [
      { src: shot("tech/ui-design.jpg"), alt: "Design workspace with interface layouts and color studies" },
      { src: shot("tech/ui-screen.jpg"), alt: "User interface design shown on a screen" },
      { src: shot("tech/ui-mockup.jpg"), alt: "Interface mockups arranged for a design review" },
    ],
  },
  {
    label: "Frontend",
    kicker: "Interfaces",
    blurb: "The layer people actually touch — fast, clear, and built to scale.",
    color: "#EF202B",
    wash: "rgba(239,32,43,0.10)",
    border: "rgba(239,32,43,0.30)",
    techs: [
      { Icon: SiReact, name: "React", desc: "UI library" },
      { Icon: SiNextdotjs, name: "Next.js", desc: "React framework" },
      { Icon: SiVuedotjs, name: "Vue", desc: "Progressive UI" },
      { Icon: SiAngular, name: "Angular", desc: "SPA framework" },
      { Icon: SiTailwindcss, name: "Tailwind", desc: "Utility-first CSS" },
    ],
    shots: [
      { src: shot("tech/fe-react.jpg"), alt: "Frontend interface built with a component library" },
      { src: shot("tech/fe-code.jpg"), alt: "Frontend source code open in an editor" },
      { src: shot("tech/fe-laptop.jpg"), alt: "Laptop showing a web interface in development" },
    ],
  },
  {
    label: "Backend",
    kicker: "Systems",
    blurb: "APIs, data, and services that stay steady when the load climbs.",
    color: "#087FD2",
    wash: "rgba(8,127,210,0.12)",
    border: "rgba(8,127,210,0.32)",
    techs: [
      { Icon: SiNodedotjs, name: "Node.js", desc: "JS runtime" },
      { Icon: SiPython, name: "Python", desc: "Core language" },
      { Icon: SiDjango, name: "Django", desc: "Python framework" },
      { Icon: SiMongodb, name: "MongoDB", desc: "NoSQL database" },
      { Icon: SiPostgresql, name: "PostgreSQL", desc: "Relational DB" },
      { Icon: SiFirebase, name: "Firebase", desc: "Backend as a service" },
    ],
    shots: [
      { src: shot("tech/be-servers.jpg"), alt: "Server racks that run backend services" },
      { src: shot("tech/be-network.jpg"), alt: "Network hardware connecting application services" },
      { src: shot("tech/be-data.jpg"), alt: "Data infrastructure behind an application backend" },
    ],
  },
  {
    label: "Mobile",
    kicker: "On the go",
    blurb: "Native and cross-platform apps, shipped from the same team.",
    color: "#EF202B",
    wash: "rgba(239,32,43,0.11)",
    border: "rgba(239,32,43,0.32)",
    techs: [
      { Icon: SiFlutter, name: "Flutter", desc: "Cross-platform" },
      { Icon: SiAndroid, name: "Android", desc: "Native Android" },
      { Icon: SiSwift, name: "Swift", desc: "iOS native" },
      { Icon: SiExpo, name: "React Native", desc: "JS mobile" },
    ],
    shots: [
      { src: shot("tech/mo-apps.jpg"), alt: "Mobile app screens on a phone" },
      { src: shot("tech/mo-phone.jpg"), alt: "Smartphone showing a native app interface" },
      { src: shot("tech/mo-device.jpg"), alt: "Handheld device used for a mobile product" },
    ],
  },
  {
    label: "Advanced Technology",
    kicker: "Intelligence",
    blurb: "Models and tooling behind the systems that learn, see, and respond.",
    color: "#0876BD",
    wash: "rgba(8,118,189,0.12)",
    border: "rgba(8,118,189,0.32)",
    techs: [
      { Icon: SiTensorflow, name: "TensorFlow", desc: "ML framework" },
      { Icon: SiPytorch, name: "PyTorch", desc: "Deep learning" },
      { Icon: SiOpencv, name: "OpenCV", desc: "Computer vision" },
      { Icon: SiLangchain, name: "LangChain", desc: "LLM apps" },
      { Icon: SiHuggingface, name: "Hugging Face", desc: "Model hub" },
      { Icon: SiOllama, name: "Ollama", desc: "Local models" },
    ],
    shots: [
      { src: shot("tech/ai-model.jpg"), alt: "Artificial intelligence interface for a language model" },
      { src: shot("tech/ai-chip.jpg"), alt: "Processor used to run machine learning models" },
      { src: shot("tech/ai-neural.jpg"), alt: "Visualization of a neural network" },
    ],
  },
  {
    label: "DevOps & Tools",
    kicker: "Delivery",
    blurb: "Versioning, containers, and cloud so production stays quiet.",
    color: "#ED202B",
    wash: "rgba(237,32,43,0.12)",
    border: "rgba(237,32,43,0.32)",
    techs: [
      { Icon: SiJavascript, name: "JavaScript", desc: "Core language" },
      { Icon: SiTypescript, name: "TypeScript", desc: "Typed JS" },
      { Icon: SiGit, name: "Git", desc: "Version control" },
      { Icon: SiDocker, name: "Docker", desc: "Containers" },
      { Icon: SiGooglecloud, name: "Cloud", desc: "Cloud platform" },
    ],
    shots: [
      { src: shot("tech/ops-cloud.jpg"), alt: "Cloud platform used to deploy applications" },
      { src: shot("tech/ops-git.jpg"), alt: "Source control workspace for a development team" },
      { src: shot("tech/ops-terminal.jpg"), alt: "Terminal used for builds, containers, and deployment" },
    ],
  },
];

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 36 : -36, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, transition: { duration: 0 } },
};

function TechMark({ tech, color, index }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 + index * 0.045, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="tech-mark" style={{ color }}>
        <tech.Icon size={22} />
      </span>
      <span className="tech-name text-slate-800">{tech.name}</span>
      <span className="tech-role text-slate-500">{tech.desc}</span>
    </motion.li>
  );
}

const shotEase = [0.22, 1, 0.36, 1];

function Scene({ shots }) {
  const reduce = useReducedMotion();
  return (
    <div className="tech-stage">
      {shots.map((item, i) => {
        const delay = 0.12 + i * 0.16;
        return (
          <figure key={item.src} className="tech-shot is-ice">
            <motion.div
              className="tech-shot-in"
              initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ delay, duration: 1.05, ease: shotEase }}
            >
              <motion.img
                src={item.src}
                alt={item.alt}
                initial={reduce ? false : { scale: 1.16 }}
                animate={{ scale: 1 }}
                whileHover={reduce ? undefined : { scale: 1.045 }}
                transition={{ delay, duration: 1.35, ease: shotEase }}
              />
              <span className="tech-ice-cast" aria-hidden="true" />
              <span className="tech-ice-glow" aria-hidden="true" />
              <span className="tech-ice-edge" aria-hidden="true" />
              {!reduce && (
                <motion.span
                  className="tech-sheen"
                  aria-hidden="true"
                  initial={{ x: "-130%" }}
                  animate={{ x: "160%" }}
                  transition={{ delay: delay + 0.35, duration: 0.9, ease: "easeInOut" }}
                />
              )}
            </motion.div>
          </figure>
        );
      })}
    </div>
  );
}

function Arrow({ dir }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      {dir === "left" ? (
        <path d="M11.5 3.5L6 9l5.5 5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M6.5 3.5L12 9l-5.5 5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

export default function TechStack() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const barRef = useRef(null);
  const pausedRef = useRef(false);

  const go = (dir) => {
    setDirection(dir);
    setIndex((current) => (current + dir + categories.length) % categories.length);
  };

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useLayoutEffect(() => {
    if (barRef.current) barRef.current.style.transform = "scaleX(0)";
  }, [index]);

  // One clock drives the line and the slide, so the category changes
  // on the same frame the line reaches the end of the card.
  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;
    let frame = 0;
    let last = performance.now();
    let elapsed = 0;
    const tick = (now) => {
      if (!pausedRef.current) elapsed += now - last;
      last = now;
      const progress = Math.min(1, elapsed / INTERVAL);
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
      if (elapsed >= INTERVAL) {
        setDirection(1);
        setIndex((current) => (current + 1) % categories.length);
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [index]);

  const active = categories[index];

  return (
    <section id="tech-stack" className="relative scroll-mt-24 overflow-hidden pb-16 pt-8 text-slate-900 sm:pb-20 sm:pt-10">
      <div className="tech-field" aria-hidden="true">
        <span className="tech-glow tech-glow-a" />
        <span className="tech-glow tech-glow-b" />
        <span className="tech-shard tech-shard-a" />
        <span className="tech-shard tech-shard-b" />
      </div>

      <div className="am-frame relative">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 text-center sm:mb-8"
        >
          <span className="eyebrow mb-5">
            <span className="eyebrow-dot" aria-hidden="true" />
            Tech stack
          </span>

          <h2 className="section-title">
            Our <span className="text-gradient">Technology</span> Stack
          </h2>

          <p className="section-lead mx-auto">
            The tools and frameworks powering every intelligent system we build — from pixel to production.
          </p>
        </motion.div>

        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="tech-stage-shell">
            <div className="tech-progress" aria-hidden="true">
              <i ref={barRef} style={{ background: active.color }} />
            </div>
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.article
                key={active.label}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="tech-panel"
                style={{
                  "--slide-accent": active.color,
                  "--slide-wash": active.wash,
                  "--slide-line": active.border,
                }}
              >
                <div className="tech-panel-grid">
                  <div className="tech-copy">
                    <div className="tech-copy-top">
                      <p className="tech-kicker text-slate-600">
                        <span style={{ background: active.color }} />
                        {active.kicker}
                      </p>
                      <div className="tech-nav">
                        <button type="button" onClick={() => go(-1)} aria-label="Previous category">
                          <Arrow dir="left" />
                        </button>
                        <p className="tech-count">
                          <b style={{ color: active.color }}>{String(index + 1).padStart(2, "0")}</b>
                          <span>/ {String(categories.length).padStart(2, "0")}</span>
                        </p>
                        <button type="button" onClick={() => go(1)} aria-label="Next category">
                          <Arrow dir="right" />
                        </button>
                      </div>
                    </div>
                    <motion.h3
                      className="tech-title"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {active.label}
                    </motion.h3>
                    <motion.p
                      className="tech-blurb text-slate-600"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.1 }}
                    >
                      {active.blurb}
                    </motion.p>
                    <ul className="tech-eco">
                      {active.techs.map((tech, i) => (
                        <TechMark key={tech.name} tech={tech} index={i} color={active.color} />
                      ))}
                    </ul>
                  </div>
                  <Scene shots={active.shots} />
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="mt-7 flex items-center justify-center">
            <div className="flex items-center gap-2" role="tablist" aria-label="Technology categories">
              {categories.map((cat, i) => {
                const selected = i === index;
                return (
                  <button
                    key={cat.label}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={cat.label}
                    onClick={() => {
                      setDirection(i >= index ? 1 : -1);
                      setIndex(i);
                    }}
                    className="h-2.5 rounded-full transition-all duration-300"
                    style={{
                      width: selected ? 28 : 10,
                      background: selected ? cat.color : "rgba(148,163,184,0.45)",
                    }}
                  />
                );
              })}
            </div>
          </div>

          <p
            className="mt-6 text-center text-[11px] uppercase tracking-[0.22em] text-slate-500"
            style={{ fontFamily: "monospace" }}
          >
            Always adopting what&apos;s next
          </p>
        </div>
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-px w-96 -translate-x-1/2"
        style={{ background: `linear-gradient(90deg, transparent, ${active.color}47, transparent)` }}
      />

      <style>{`
        #tech-stack { background: #eef3fb; }
        .tech-field {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(820px 380px at 8% 8%, rgba(190, 216, 255, 0.7), transparent 62%),
            radial-gradient(680px 460px at 96% 88%, rgba(214, 196, 255, 0.45), transparent 58%),
            linear-gradient(180deg, #f7f9fd 0%, #e7eef8 52%, #f4f1fa 100%);
        }
        .tech-glow, .tech-shard { position: absolute; pointer-events: none; }
        .tech-glow { border-radius: 999px; filter: blur(40px); }
        .tech-glow-a { width: 280px; height: 180px; left: 6%; top: 18%; background: rgba(120, 176, 240, 0.28); }
        .tech-glow-b { width: 240px; height: 200px; right: 8%; bottom: 12%; background: rgba(198, 176, 240, 0.26); }
        .tech-shard {
          background: linear-gradient(160deg, rgba(255,255,255,0.9), rgba(168, 198, 242, 0.28));
          clip-path: polygon(50% 0, 100% 36%, 80% 100%, 18% 100%, 0 40%);
        }
        .tech-shard-a { width: 150px; height: 190px; left: -36px; bottom: 28px; opacity: 0.55; transform: rotate(16deg); }
        .tech-shard-b { width: 110px; height: 146px; right: 3%; top: 18px; opacity: 0.4; transform: rotate(-14deg); }
        .tech-stage-shell { position: relative; overflow: hidden; border-radius: 32px; }
        .tech-panel {
          position: relative;
          border-radius: 32px;
          padding: 28px 22px 24px;
          background:
            linear-gradient(180deg, rgba(255,255,255,0.78), rgba(255,255,255,0.5)),
            radial-gradient(90% 80% at 100% 0%, var(--slide-wash), transparent 56%);
          border: 1px solid rgba(255,255,255,0.78);
          box-shadow: 0 30px 70px -36px rgba(70, 104, 150, 0.45), inset 0 1px 0 rgba(255,255,255,0.9);
          backdrop-filter: blur(16px);
        }
        .tech-progress { position: absolute; left: 0; right: 0; bottom: 0; z-index: 3; height: 2px; background: rgba(15,23,42,0.08); }
        .tech-progress i { display: block; height: 100%; width: 100%; transform: scaleX(0); transform-origin: left center; }
        .tech-panel-grid { display: grid; gap: 22px; }
        .tech-copy-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
        .tech-kicker {
          display: flex; align-items: center; gap: 10px; margin: 0;
          font-size: 11px; font-weight: 650; letter-spacing: 0.22em; text-transform: uppercase;
        }
        .tech-kicker span { width: 3px; height: 16px; border-radius: 99px; }
        .tech-nav { display: flex; align-items: center; gap: 8px; }
        .tech-nav button {
          display: grid; place-items: center; width: 36px; height: 36px; border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.8); background: rgba(255,255,255,0.55);
          color: #334155; backdrop-filter: blur(8px); transition: border-color 0.3s ease, color 0.3s ease;
        }
        .tech-nav button:hover { border-color: var(--slide-accent); color: #0f172a; }
        .tech-count { margin: 0; min-width: 4.2rem; text-align: center; font-size: 13px; font-weight: 650; letter-spacing: 0.04em; font-variant-numeric: tabular-nums; }
        .tech-count span { color: #94a3b8; font-weight: 550; }
        .tech-title {
          margin: 14px 0 0; max-width: 11ch;
          font-family: Syne, sans-serif; font-size: clamp(36px, 4vw, 54px);
          line-height: 0.92; letter-spacing: -0.045em; font-weight: 750; color: #0f172a;
        }
        .tech-blurb { max-width: 38ch; margin: 14px 0 0; font-size: 15px; line-height: 1.6; }
        .tech-eco {
          display: grid; grid-template-columns: 1fr; gap: 0; margin: 22px 0 0; padding: 0; list-style: none;
          background-image: linear-gradient(rgba(15,23,42,0.08), rgba(15,23,42,0.08));
          background-repeat: no-repeat; background-size: 0 0;
        }
        .tech-eco li {
          display: grid; grid-template-columns: 28px minmax(0, 1fr); grid-template-rows: auto auto;
          column-gap: 12px; align-items: center; padding: 12px 8px;
          border-top: 1px solid rgba(15,23,42,0.08); border-radius: 12px;
          transition: background-color 0.35s ease;
        }
        .tech-eco li:hover { background: rgba(255,255,255,0.55); }
        .tech-mark { grid-row: 1 / span 2; display: grid; place-items: center; width: 28px; height: 28px; }
        .tech-name { font-size: 14px; font-weight: 650; letter-spacing: -0.02em; line-height: 1.2; transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
        .tech-role { font-size: 12px; line-height: 1.3; }
        .tech-eco li:hover .tech-name { transform: translateX(4px); }
        .tech-stage {
          position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));
          grid-template-rows: 180px; gap: 12px; align-items: stretch;
        }
        .tech-stage::before {
          content: ""; position: absolute; inset: 8% 4%; z-index: 0;
          background: radial-gradient(closest-side, rgba(120, 176, 240, 0.35), transparent 74%);
          filter: blur(16px);
        }
        .tech-shot {
          position: relative; z-index: 1; margin: 0; width: 100%; height: 100%; min-width: 0; min-height: 0;
          overflow: hidden; border-radius: 22px; background: #e7eef8;
          box-shadow: 0 22px 40px -28px rgba(40, 70, 120, 0.65);
        }
        .tech-shot-in { position: absolute; inset: 0; }
        .tech-shot img {
          position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center;
          filter: saturate(0.72) contrast(1.05) brightness(1.04);
        }
        .tech-sheen {
          position: absolute; top: 0; bottom: 0; left: 0; z-index: 3; width: 42%;
          background: linear-gradient(105deg, transparent, rgba(255,255,255,0.42), transparent);
          pointer-events: none;
        }
        .tech-ice-cast, .tech-ice-glow, .tech-ice-edge { position: absolute; inset: 0; pointer-events: none; }
        .tech-ice-cast { background: linear-gradient(165deg, #f4f9ff 0%, #b9d4f6 48%, #d9d2f7 100%); mix-blend-mode: color; opacity: 0.4; }
        .tech-ice-glow { background: linear-gradient(180deg, rgba(255,255,255,0.28), transparent 42%); mix-blend-mode: soft-light; }
        .tech-ice-edge { box-shadow: inset 0 0 0 1px rgba(255,255,255,0.45); }
        @media (min-width: 720px) {
          .tech-panel { padding: 32px 28px 28px; }
          .tech-eco { grid-template-columns: 1fr 1fr; column-gap: 8px; background-size: 1px 100%; background-position: center; }
          .tech-eco li:nth-child(odd) { padding-right: 18px; }
          .tech-eco li:nth-child(even) { padding-left: 18px; }
          .tech-stage { grid-template-rows: 240px; gap: 14px; }
        }
        @media (min-width: 1024px) {
          .tech-panel { padding: 34px 26px 30px 40px; }
          .tech-panel-grid { grid-template-columns: minmax(280px, 0.78fr) minmax(0, 1.22fr); gap: 28px; align-items: stretch; }
          .tech-copy { position: relative; z-index: 2; }
          .tech-nav { margin-left: auto; }
          .tech-stage { grid-template-rows: 320px; gap: 16px; }
        }
        @keyframes techStackFill {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </section>
  );
}
