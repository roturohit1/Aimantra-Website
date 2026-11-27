import React, { useLayoutEffect, useRef } from "react";
import { useNavigate } from "../../navigation";
import { BadgeCheck, Cloud, Cpu, Gauge, Headset, Sparkles } from "lucide-react";
import gsap from "gsap";
import "./AimantraVideoHero.css";

const IMPACT_WORDS = ["impact.", "products.", "reality.", "software.", "systems.", "results.", "impact."];

const features = [
  { Icon: Gauge, label: "Performance", cls: "feature-performance", to: "#tech-stack" },
  { Icon: Headset, label: "Support", cls: "feature-speed", to: "#why-us" },
  { Icon: Cpu, label: "Modern Tech", cls: "feature-modern", to: "#tech-stack" },
  { Icon: Cloud, label: "Scalable", cls: "feature-cloud", to: "#services" },
  { Icon: Sparkles, label: "Intelligence", cls: "feature-insight", to: "#about" },
  { Icon: BadgeCheck, label: "Proven", cls: "feature-scale", to: "#why-us" },
];

function GrowthChart() {
  return (
    <svg className="avh-chart" viewBox="0 0 520 190" role="img" aria-label="Upward growth chart">
      <defs>
        <linearGradient id="avh-line" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#77c9ff" />
          <stop offset="1" stopColor="#19a7ff" />
        </linearGradient>
        <linearGradient id="avh-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#39baff" stopOpacity=".24" />
          <stop offset="1" stopColor="#39baff" stopOpacity="0" />
        </linearGradient>
        <filter id="avh-glow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <path className="avh-chart-area" d="M8 153 C55 146 56 116 99 126 S148 103 183 111 S226 79 262 91 S308 57 342 70 S391 37 423 45 S468 15 495 10 L495 180 L8 180Z" fill="url(#avh-area)" />
      <path className="avh-chart-line" d="M8 153 C55 146 56 116 99 126 S148 103 183 111 S226 79 262 91 S308 57 342 70 S391 37 423 45 S468 15 495 10" fill="none" stroke="url(#avh-line)" strokeWidth="5" strokeLinecap="round" filter="url(#avh-glow)" />
      <path className="avh-chart-arrow" d="M470 10 L500 5 L493 34" fill="none" stroke="#27b5ff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="423" cy="45" r="5" fill="#dff7ff" />
    </svg>
  );
}

function Dashboard() {
  return (
    <div className="avh-dashboard-wrap">
      <div className="avh-dashboard-tilt">
      <div className="avh-dashboard">
        <aside className="avh-sidebar">
          <div className="avh-brand">
            <img src={`${process.env.PUBLIC_URL}/logo-mark.png`} alt="" className="avh-brand-mark" />
            <img src={`${process.env.PUBLIC_URL}/logo-wordmark.png`} alt="AiMantra" className="avh-brand-word" />
          </div>
          <div className="avh-side-search">⌕ <span>Search anything...</span></div>
          <div className="avh-side-link active">▦ <span>Dashboard</span></div>
          <div className="avh-side-link">◇ <span>Projects</span></div>
          <div className="avh-side-link">▥ <span>Analytics</span></div>
          <div className="avh-side-caption">Active Clients</div>
          <div className="avh-side-caption">Uptime <b>99.9%</b></div>
        </aside>
        <main className="avh-main">
          <header className="avh-topbar"><span>⌕ <small>Search anything...</small></span><div>♧　♧　<span className="avh-avatar">A</span></div></header>
          <section className="avh-dashboard-content">
            <div className="avh-heading-row"><div><h2>Turn Ideas<br/>Into Impact</h2><p>Build. Scale. Grow.</p><button className="avh-start">Get Started</button></div><div className="avh-growth-number">+48%<span>↗</span></div></div>
            <div className="avh-chart-wrap"><GrowthChart /><span className="avh-chart-label">+48%</span></div>
            <div className="avh-stats">
              <div><small>Total Projects</small><strong data-count="250" data-suffix="+">0</strong><i>▣</i></div>
              <div><small>Active Clients</small><strong data-count="120" data-suffix="+">0</strong><i>♙</i></div>
              <div><small>Uptime</small><strong data-count="99.9" data-suffix="%" data-decimals="1">0</strong><em /><i>⌁</i></div>
            </div>
            <div className="avh-project-row"><div className="avh-building"><span>✧</span></div><div><b>Enterprise-Grade<br/>Solutions</b><small>Built for performance,<br/>scaled for growth.</small></div><span className="avh-row-arrow">↗</span></div>
          </section>
        </main>
      </div>
      <div className="avh-dashboard-shadow" />
      </div>
    </div>
  );
}

/* Entrance track: bottom-left, up across the top, then down to the bottom-right.
   ViewBox is 0–100 so the track stretches with the stage on every breakpoint. */
const CARD_TRACK =
  "M8 84 C28 80 30 8 52 6 C74 4 86 28 92 86";

const TRACK_FALLBACK = [
  { x: 8, y: 84 },
  { x: 22, y: 62 },
  { x: 36, y: 28 },
  { x: 52, y: 6 },
  { x: 68, y: 8 },
  { x: 80, y: 22 },
  { x: 88, y: 52 },
  { x: 92, y: 86 },
];

function trackSampler(path) {
  const samples = 80;
  const pts = [];
  const length = path && typeof path.getTotalLength === "function" ? path.getTotalLength() : 0;
  if (length > 0) {
    for (let i = 0; i <= samples; i += 1) {
      const point = path.getPointAtLength((i / samples) * length);
      pts.push({ x: point.x, y: point.y });
    }
  } else {
    pts.push(...TRACK_FALLBACK);
  }
  return (progress, stage) => {
    const u = Math.min(1, Math.max(0, progress));
    const box = stage.getBoundingClientRect();
    const f = u * (pts.length - 1);
    const i = Math.min(pts.length - 2, Math.floor(f));
    const t = f - i;
    const a = pts[i];
    const b = pts[i + 1];
    const vx = a.x + (b.x - a.x) * t;
    const vy = a.y + (b.y - a.y) * t;
    const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    return {
      x: (vx / 100) * box.width,
      y: (vy / 100) * box.height,
      angle,
    };
  };
}

function layoutCenter(card, stage) {
  let x = card.offsetWidth / 2;
  let y = card.offsetHeight / 2;
  let node = card;
  while (node && node !== stage) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent;
  }
  return { x, y };
}

function placeOnTrack(card, progress, rest, at, stage) {
  const travel = 0.76;
  const t = Math.min(1, Math.max(0, progress));
  let x;
  let y;
  let rotation;
  let scale;
  let opacity;

  if (t < travel) {
    const u = t / travel;
    const point = at(u, stage);
    const bank = Math.sin(Math.PI * u);
    x = point.x - rest.x;
    y = point.y - rest.y;
    rotation = Math.max(-14, Math.min(14, point.angle)) * 0.24 * bank;
    scale = 0.9 + u * 0.06;
    opacity = Math.min(1, u / 0.14);
  } else {
    const u = (t - travel) / (1 - travel);
    const settle = 1 - (1 - u) ** 3;
    const end = at(1, stage);
    x = (end.x - rest.x) * (1 - settle);
    y = (end.y - rest.y) * (1 - settle);
    rotation = 0;
    scale = 0.96 + settle * 0.04;
    opacity = 1;
  }

  gsap.set(card, {
    x,
    y,
    rotation,
    scale,
    opacity,
    force3D: true,
    transformOrigin: "50% 50%",
    pointerEvents: t >= 1 ? "auto" : "none",
  });
}

export default function AimantraVideoHero() {
  const rootRef = useRef(null);
  const navigate = useNavigate();

  const openSection = (to) => {
    if (to.startsWith("#") && window.location.pathname === "/") {
      const target = document.querySelector(to);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", to);
        return;
      }
    }
    navigate(to);
  };

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = (sel) => root.querySelector(sel);
    const qa = (sel) => root.querySelectorAll(sel);

    const copy = qa("h1");
    const wrap = q(".avh-dashboard-wrap");
    const tilt = q(".avh-dashboard-tilt");
    const line = q(".avh-chart-line");
    const area = q(".avh-chart-area");
    const arrow = q(".avh-chart-arrow");
    const growth = qa(".avh-growth-number, .avh-chart-label");
    const cards = qa(".avh-feature");
    const statCards = qa(".avh-stats > div");
    const counts = qa(".avh-stats strong");
    const cursor = q(".avh-cursor");
    const button = q(".avh-start");
    const stage = q(".avh-visual-stage");

    const showFinal = () => {
      gsap.set([copy, wrap, area, arrow, ...growth, ...cards, ...statCards, cursor], { opacity: 1, clearProps: "x,y,scale,rotation" });
      cards.forEach((card) => {
        card.style.zIndex = "";
        card.style.pointerEvents = "";
        card.classList.remove("is-on-track");
      });
      gsap.set(wrap, { xPercent: -50, yPercent: -50, rotationX: 3, rotationY: -5, rotationZ: -1, scale: 1, opacity: 1 });
      if (line) gsap.set(line, { strokeDashoffset: 0 });
      counts.forEach((el) => {
        const value = Number(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        el.textContent = (el.dataset.decimals ? value.toFixed(1) : Math.round(value)) + suffix;
      });
    };

    if (reduced) {
      showFinal();
      return undefined;
    }

    // getTotalLength is missing in some environments (e.g. jsdom in tests).
    const pathLength = (el, fallback) =>
      el && typeof el.getTotalLength === "function" ? el.getTotalLength() : fallback;
    const length = pathLength(line, 700);
    const arrowLength = pathLength(arrow, 80);
    gsap.set(copy, { opacity: 0, y: 16 });
    gsap.set(wrap, { xPercent: -50, yPercent: -50, rotationX: 8, rotationY: -10, rotationZ: -2, scale: 0.94, opacity: 0, transformPerspective: 1400 });
    gsap.set(tilt, { transformPerspective: 900 });
    if (line) gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
    if (arrow) gsap.set(arrow, { strokeDasharray: arrowLength, strokeDashoffset: arrowLength });
    gsap.set(area, { opacity: 0 });
    gsap.set(growth, { opacity: 0, y: 8 });
    const track = q(".avh-motion-track path");
    const at = trackSampler(track);
    gsap.set(cards, { clearProps: "x,y,rotation,scale" });
    const rests = [...cards].map((card) => layoutCenter(card, stage));
    cards.forEach((card, index) => {
      placeOnTrack(card, 0, rests[index], at, stage);
    });
    gsap.set(statCards, { opacity: 0, y: 10 });
    gsap.set(cursor, { opacity: 0, x: -36, y: 28 });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.to(copy, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.25)
      .to(wrap, {
        opacity: 1,
        scale: 1,
        rotationX: 3,
        rotationY: -5,
        rotationZ: -1,
        duration: 1.35,
        ease: "power3.inOut",
      }, 1)
      .to(line, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut" }, 2)
      .to(area, { opacity: 1, duration: 0.8 }, 2.4)
      .to(arrow, { strokeDashoffset: 0, duration: 0.45, ease: "power2.out" }, 3.35)
      .to(growth, { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 }, 3.15);

    cards.forEach((card, index) => {
      const progress = { t: 0 };
      tl.to(progress, {
        t: 1,
        duration: 1.85,
        ease: "power2.inOut",
        onStart: () => {
          card.classList.add("is-on-track");
          card.style.zIndex = String(8 + index);
        },
        onUpdate: () => placeOnTrack(card, progress.t, rests[index], at, stage),
        onComplete: () => {
          placeOnTrack(card, 1, rests[index], at, stage);
          card.classList.remove("is-on-track");
          card.style.zIndex = "";
        },
      }, 1.15 + index * 0.22);
    });

    tl.to(statCards, { opacity: 1, y: 0, duration: 0.45, stagger: 0.1 }, 3.5);
    counts.forEach((el) => {
      const value = Number(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      const decimals = el.dataset.decimals ? 1 : 0;
      const proxy = { n: 0 };
      tl.to(proxy, {
        n: value,
        duration: 1.15,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = (decimals ? proxy.n.toFixed(1) : Math.round(proxy.n)) + suffix;
        },
      }, 3.65);
    });

    tl.to(cursor, { opacity: 1, duration: 0.25 }, 4.15)
      .to(cursor, { x: 8, y: -6, duration: 0.9, ease: "power2.inOut" }, 4.25)
      .to(button, { scale: 0.94, duration: 0.09, yoyo: true, repeat: 1, ease: "power1.inOut" }, 5.2)
      .add(() => button.classList.add("is-pressed"), 5.2)
      .add(() => button.classList.remove("is-pressed"), 5.45);

    tl.add(() => {
      gsap.to(wrap, { y: -12, duration: 3.1, ease: "sine.inOut", yoyo: true, repeat: -1 });
      cards.forEach((card, index) => {
        gsap.to(card, {
          y: index % 2 ? -8 : -12,
          duration: 2.6 + (index % 3) * 0.35,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: index * 0.12,
        });
      });
    });

    tl.pause();
    let observer;
    if (typeof IntersectionObserver === "function") {
      observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          observer = undefined;
          tl.play();
        }
      }, { threshold: 0.28 });
      observer.observe(root);
    } else {
      tl.play();
    }

    const onMove = (event) => {
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      gsap.to(tilt, { rotationY: x * 7, rotationX: -y * 5, duration: 0.7, ease: "power2.out", overwrite: "auto" });
    };
    // Parallax tilt only for real hover pointers (skips touch devices).
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (finePointer) stage.addEventListener("pointermove", onMove);

    return () => {
      if (observer) observer.disconnect();
      if (finePointer) stage.removeEventListener("pointermove", onMove);
      tl.kill();
      gsap.killTweensOf([wrap, tilt, ...cards]);
      gsap.set(cards, { clearProps: "x,y,rotation,scale,opacity" });
    };
  }, []);

  return (
    <section className="avh-hero" ref={rootRef}>
      <div className="avh-hero-bg" aria-hidden="true">
        <img src={`${process.env.PUBLIC_URL}/media/cinema-poster.jpg`} alt="" />
      </div>
      <div className="avh-hero-inner">
        <header className="avh-head">
          <div>
            <h1 aria-label="Turn ideas into impact.">
              <span className="avh-word" style={{ animationDelay: "0.05s" }}>Turn</span>{" "}
              <span className="avh-word" style={{ animationDelay: "0.16s" }}>ideas</span>{" "}
              <span className="avh-word" style={{ animationDelay: "0.28s" }}>into</span>{" "}
              <span className="avh-rotator" aria-hidden="true">
                <span className="avh-rotator-track">
                  {IMPACT_WORDS.map((word, index) => (
                    <span key={`${word}-${index}`}>{word}</span>
                  ))}
                </span>
              </span>
            </h1>
          </div>
          <p className="avh-aside">
            Platforms, automation, and SaaS products — designed with care and built to scale.
          </p>
        </header>
        <div className="avh-visual-stage">
          <svg className="avh-motion-track" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d={CARD_TRACK} />
          </svg>
          <Dashboard />
          {features.map((feature) => (
            <div className={`avh-feature ${feature.cls}`} key={feature.cls}>
              <button type="button" className="avh-pill" onClick={() => openSection(feature.to)}>
                <span className="avh-pill-icon" aria-hidden="true"><feature.Icon strokeWidth={2} /></span>
                {feature.label}
              </button>
            </div>
          ))}
          <div className="avh-cursor"><span/></div>
        </div>
      </div>
    </section>
  );
}
