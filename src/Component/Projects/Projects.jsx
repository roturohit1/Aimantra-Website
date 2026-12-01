"use client";

import { motion, useMotionValue, animate, useReducedMotion } from "framer-motion";
import { useState, useRef, useEffect } from 'react';
import { Link } from "../../navigation";
import { Layers, Globe, Palette, Smartphone, MonitorSmartphone, Megaphone, FileText, ArrowUpRight, Rocket, Users,Brain, CheckCircle2   } from "lucide-react";
import ProjectShowcase from "./ProjectShowcase";

/* ─── useMeasure ────────────────────────────────────────────────────────────── */
function useMeasure() {
  const ref = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    if (!ref.current) return;
    const observer = new ResizeObserver(([entry]) => {
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, size];
}

/* ─── InfiniteSlider ────────────────────────────────────────────────────────── */
function InfiniteSlider({ children, gap = 16, speed = 25, speedOnHover, reverse = false, className = "" }) {
  const [currentDuration, setCurrentDuration] = useState(speed);
  const [ref, { width }] = useMeasure();
  const translation = useMotionValue(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [key, setKey] = useState(0);
  const [ready, setReady] = useState(false);
  const reduceMotion = useReducedMotion();
  // Keep the first paint identical to the server, then enable the marquee.
  const looping = ready && !reduceMotion;

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    // Users who prefer reduced motion get a static, swipeable row instead.
    if (!looping) return undefined;
    let controls;
    const contentSize = width + gap;
    const from = reverse ? -contentSize / 2 : 0;
    const to   = reverse ? 0 : -contentSize / 2;

    if (isTransitioning) {
      controls = animate(translation, [translation.get(), to], {
        ease: "linear",
        duration: currentDuration * Math.abs((translation.get() - to) / contentSize),
        onComplete: () => { setIsTransitioning(false); setKey(k => k + 1); },
      });
    } else {
      controls = animate(translation, [from, to], {
        ease: "linear",
        duration: currentDuration,
        repeat: Infinity,
        repeatType: "loop",
        repeatDelay: 0,
        onRepeat: () => translation.set(from),
      });
    }
    return controls?.stop;
  }, [key, translation, currentDuration, width, gap, isTransitioning, reverse, looping]);

  const hoverProps = speedOnHover && looping ? {
    onHoverStart: () => { setIsTransitioning(true); setCurrentDuration(speedOnHover); },
    onHoverEnd:   () => { setIsTransitioning(true); setCurrentDuration(speed); },
  } : {};

  return (
    <div className={`${ready && reduceMotion ? "overflow-x-auto" : "overflow-hidden"} ${className}`}>
      <motion.div
        ref={ref}
        className="flex w-max"
        style={{ x: translation, gap: `${gap}px` }}
        {...hoverProps}
      >
        {children}
        {looping && children}
      </motion.div>
    </div>
  );
}

/* ─── LogoMark ──────────────────────────────────────────────────────────────── */
function LogoMark({ project }) {
  return (
    <div className="am-stack-logo">
      <img
        src={project.logo}
        alt={project.name}
        className="am-partner-logo"
        loading="lazy"
      />
    </div>
  );
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `${r},${g},${b}`;
}

/* ─── Featured Projects ─────────────────────────────────────────────────────── */
const featuredProjects = [
  { name: "NVIDIA",    logo: "https://svgl.app/library/nvidia-wordmark-light.svg"        },
  { name: "Supabase",  logo: "https://svgl.app/library/supabase_wordmark_light.svg"      },
  { name: "OpenAI",    logo: "https://svgl.app/library/openai_wordmark_light.svg"        },
  { name: "Turso",     logo: "https://svgl.app/library/turso-wordmark-light.svg"         },
  { name: "Vercel",    logo: "https://svgl.app/library/vercel_wordmark.svg"              },
  { name: "GitHub",    logo: "https://svgl.app/library/github_wordmark_light.svg"        },
  { name: "Claude AI", logo: "https://svgl.app/library/claude-ai-wordmark-icon_light.svg"},
  { name: "Clerk",     logo: "https://svgl.app/library/clerk-wordmark-light.svg"         },
];

/* ─── Services Data ──────────────────────────────────────────────────────────── */
const services = [
  {
    icon: Globe,
    title: "Web Development",
    kicker: "Product engineering",
    description: "Sites and web apps built for speed, clarity, and the load that comes after launch.",
    color: '#0876BD',
    accent: '#087FD2',
  },
  {
    icon: Palette,
    title: "Web Designing",
    kicker: "Interface systems",
    description: "Visual systems, type, and interaction that make a product feel considered on every screen.",
    color: '#EF202B',
    accent: '#ED202B',
  },
  {
    icon: Smartphone,
    title: "Android Development",
    kicker: "Native mobile",
    description: "Android products shaped for everyday use — fast, stable, and finished to a high standard.",
    color: '#0876BD',
    accent: '#087FD2',
  },
  {
    icon: MonitorSmartphone,
    title: "iOS Development",
    kicker: "Apple platforms",
    description: "App Store work with the restraint, performance, and polish Apple users expect.",
    color: '#EF202B',
    accent: '#ED202B',
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    kicker: "Demand",
    description: "Positioning and campaigns that turn attention into qualified conversations.",
    color: '#0876BD',
    accent: '#087FD2',
  },
  {
    icon: FileText,
    title: "Content Marketing",
    kicker: "Brand voice",
    description: "A consistent voice across the channels where your audience already spends time.",
    color: '#EF202B',
    accent: '#ED202B',
  },
];

/* ─── ServiceCard ─────────────────────────────────────────────────────────────── */
function ServiceCard({ service, index }) {
  const Icon = service.icon;
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.div className="h-[360px] w-[300px] shrink-0 sm:h-[380px] sm:w-[340px]">
      <Link
        to="/contact"
        className="group relative flex h-full w-full flex-col overflow-hidden rounded-[28px] border border-slate-200/90 bg-white p-7 no-underline shadow-soft outline-none transition duration-300 ease-out hover:-translate-y-1.5 hover:border-transparent hover:shadow-lift focus-visible:ring-2 focus-visible:ring-brand/40 sm:p-8"
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-8 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
          style={{ background: `linear-gradient(90deg, ${service.color}, ${service.accent})` }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: `radial-gradient(circle, rgba(${hexToRgb(service.color)},0.16) 0%, transparent 68%)` }}
        />

        <div className="relative flex items-start justify-between gap-4">
          <span
            className="svc-icon flex h-[52px] w-[52px] items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-[1.04]"
            style={{
              background: `rgba(${hexToRgb(service.color)}, 0.1)`,
              color: service.color,
              boxShadow: `inset 0 0 0 1px rgba(${hexToRgb(service.color)}, 0.16)`,
            }}
          >
            <Icon size={22} strokeWidth={1.7} />
          </span>
          <span
            className="text-[13px] font-semibold tabular-nums tracking-[0.22em]"
            style={{ color: service.color }}
          >
            {num}
          </span>
        </div>

        <p
          className="relative mt-8 text-[11px] font-semibold uppercase tracking-[0.22em]"
          style={{ color: service.color }}
        >
          {service.kicker}
        </p>
        <h3 className="relative mt-2 text-[1.35rem] font-semibold leading-snug tracking-tight text-slate-950">
          {service.title}
        </h3>
        <p className="relative mt-3 text-[15px] leading-relaxed text-slate-600">
          {service.description}
        </p>

        <span
          className="relative mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-5 text-sm font-semibold text-slate-900"
        >
          Start a conversation
          <span
            className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full"
            style={{ color: service.color }}
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 opacity-100 transition-opacity duration-300 group-hover:opacity-0"
              style={{ background: `rgba(${hexToRgb(service.color)}, 0.12)` }}
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: service.color }}
            />
            <ArrowUpRight
              size={16}
              className="relative text-current transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:!text-white"
            />
          </span>
        </span>
      </Link>
    </motion.div>
  );
}
function StatCard({ number, suffix, label, icon: Icon, delay, color }) {
  const [play, setPlay] = useState(false);

  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.45 }}
      onViewportEnter={() => setPlay(true)}
      transition={{ delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-center gap-2 p-7 rounded-2xl overflow-hidden group"
      style={{
        background: 'var(--am-card)',
        border: '1px solid var(--am-line)',
        backdropFilter: 'blur(12px)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      whileHover={{
        borderColor: color + '55',
        boxShadow: `0 0 30px ${color}22, inset 0 1px 0 rgba(15,23,42,0.08)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 50% 80%, ${color}18 0%, transparent 70%)` }}
      />
      <span
        className="mb-1 flex h-10 w-10 items-center justify-center rounded-xl"
        style={{ background: `${color}18`, border: `1px solid ${color}30` }}
      >
        <Icon size={18} style={{ color }} />
      </span>
      <h3
        className="text-4xl md:text-5xl font-black leading-none"
        style={{
          background: `linear-gradient(135deg, ${color}, ${color}88)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontFamily: "'Syne', sans-serif",
        }}
      >
        <Counter target={number} suffix={suffix} active={play} />
      </h3>
      <p className="text-xs uppercase tracking-widest text-slate-600">
        {label}
      </p>
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[1px] w-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
      />
    </motion.div>
  );
}
function Counter({ target, suffix = "", active = false }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    const end = parseInt(target, 10);
    if (!Number.isFinite(end)) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCount(end);
      return undefined;
    }
    let frame = 0;
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * end));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  return <span style={{ fontVariantNumeric: "tabular-nums" }}>{count}{suffix}</span>;
}

/* ─── MAIN ──────────────────────────────────────────────────────────────────── */
const Projects = ({ livePreview = false, expandOnScroll = true }) => {
  const features = [
      { icon: Brain,  title: 'AI-Powered Intelligence',    desc: 'Intelligent automation baked into every layer of your product.',  delay: 0.1 },
      { icon: Layers, title: 'Scalable SaaS Architecture', desc: 'From MVP to enterprise — built to grow without breaking.',         delay: 0.2 },
      { icon: Rocket, title: 'Rapid Delivery',             desc: 'Structured sprints, fast iteration, shipped on time.',             delay: 0.3 },
      { icon: Users,  title: 'Expert Team',                desc: '25+ engineers, designers, and AI specialists in your corner.',     delay: 0.4 },
    ];
  const stats = [
    { number: 3,  suffix: '+', label: 'Years Experience',    icon: Rocket,       color: '#0876BD', delay: 0.1 },
    { number: 50, suffix: '+', label: 'Projects Delivered',  icon: Layers,       color: '#EF202B', delay: 0.2 },
    { number: 25, suffix: '+', label: 'Team Members',        icon: Users,        color: '#0876BD', delay: 0.3 },
    { number: 98, suffix: '%', label: 'Client Satisfaction', icon: CheckCircle2, color: '#EF202B', delay: 0.4 },
  ];
  return (
    <section
      id="projects"
      className="relative scroll-mt-24 bg-[#F7F8FB] pb-16 text-slate-900"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,212,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(124,58,237,1) 1px,transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
        <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[400px] rounded-full bg-[#0E6BA8] opacity-[0.07] blur-[130px]" />
        <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full bg-[#EF202B] opacity-[0.05] blur-[130px]" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px"
          style={{ background: 'linear-gradient(90deg,transparent,rgba(14,107,168,0.5),rgba(124,58,237,0.4),transparent)' }}
        />
      </div>

      <ProjectShowcase livePreview={livePreview} expandOnScroll={expandOnScroll} />

      <div id="after-products" className="relative scroll-mt-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="am-stack"
        >
          <p className="am-stack-label">Powering products built with</p>
          <div id="stack-rail" className="am-stack-rail">
            <InfiniteSlider gap={0} speed={46} speedOnHover={72}>
              {featuredProjects.map((project) => (
                <LogoMark key={project.name} project={project} />
              ))}
            </InfiniteSlider>
          </div>
        </motion.div>
      </div>

      {/* ── SERVICES SECTION ─────────────────────────────────────────────────────── */}
      <div id="services" className="relative mt-16 scroll-mt-24">

        {/* Section separator */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px pointer-events-none"
          style={{ background: 'linear-gradient(90deg,transparent,rgba(14,107,168,0.4),rgba(124,58,237,0.3),transparent)' }}
        />

        {/* Extra ambient glow for services */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[#0E6BA8] opacity-[0.04] blur-[100px] pointer-events-none" />

        <div className="am-frame relative">

          {/* Services Header */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="eyebrow mb-5">
              <span className="eyebrow-dot" aria-hidden="true" />
              What we do
            </span>

            <h2 className="section-title">
              Ideal <span className="svc-title-move">Solutions</span> For You
            </h2>

            <p className="section-lead mx-auto">
              Six practices, one team — from the first interface to the product people actually use.
            </p>

            <div className="section-divider mx-auto" />
          </motion.div>

          <div
            className="relative"
            style={{
              maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
            }}
          >
            <InfiniteSlider gap={20} speed={46} speedOnHover={92}>
              {services.map((service, i) => (
                <ServiceCard key={service.title} service={service} index={i} />
              ))}
            </InfiniteSlider>
          </div>
          <style>{`
            @keyframes svc-shift {
              0% { background-position: 0% 50%; }
              100% { background-position: 200% 50%; }
            }
            .svc-title-move {
              background-image: linear-gradient(105deg, #0e6ba8 0%, #38bdf8 40%, #0e6ba8 80%);
              background-size: 200% 100%;
              -webkit-background-clip: text;
              background-clip: text;
              color: transparent;
              -webkit-text-fill-color: transparent;
              animation: svc-shift 5.5s linear infinite;
            }
            @keyframes svc-float {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-5px); }
            }
            .svc-icon { animation: svc-float 3.4s ease-in-out infinite; }
            .group:hover .svc-icon { animation: none; }
          `}</style>

        </div>
      </div>

      {/* Bottom separator */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg,transparent,rgba(124,58,237,0.3),transparent)' }}
      />
         <section className="am-numbers py-20 bg-[#F7F8FB] text-slate-900 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-px bg-gradient-to-r from-transparent via-[#0E6BA8] to-transparent" />
        
        <div className="am-frame relative">
          <p className="mb-10 text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-500">
            By the numbers
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
          </div>
        </div>
      </section>
      
    </section>
  );
};

export default Projects;