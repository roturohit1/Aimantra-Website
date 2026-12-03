'use client'

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CheckCircle2, Brain, Layers, Rocket, Users, Eye, Target, Star } from "lucide-react";
import { useNavigate } from '../../navigation';

/* ─── COUNTER ─────────────────────────────────────────────────────────────── */
function Counter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const end = parseInt(target);
          const incrementTime = 20;
          const step = Math.ceil(end / (1500 / incrementTime));
          const timer = setInterval(() => {
            start += step;
            if (start >= end) { start = end; clearInterval(timer); }
            setCount(start);
          }, incrementTime);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

/* ─── FEATURE ROW ──────────────────────────────────────────────────────────── */
function Feature({ icon: Icon, title, desc, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.45 }}
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_8px_24px_rgba(16,40,90,0.04)]"
    >
      <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#0E6BA8]/10 text-[#0E6BA8]">
        <Icon size={16} />
      </span>
      <p className="text-sm font-semibold text-[#101b39]">{title}</p>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">{desc}</p>
    </motion.div>
  );
}

/* ─── STAT CARD ────────────────────────────────────────────────────────────── */
function StatCard({ number, suffix, label, icon: Icon, delay, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className="relative flex flex-col items-center gap-2 p-7 rounded-2xl overflow-hidden group"
      style={{
        background: '#ffffff',
        border: '1px solid rgba(15,23,42,0.08)',
        backdropFilter: 'blur(12px)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      whileHover={{
        borderColor: color + '55',
        boxShadow: `0 0 30px ${color}22, inset 0 1px 0 rgba(255,255,255,0.07)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 50% 80%, ${color}18 0%, transparent 70%)` }}
      />
      <span
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-1"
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
        <Counter target={number} suffix={suffix} />
      </h3>
      <p className="text-slate-500 text-xs tracking-widest uppercase">{label}</p>
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[1px] w-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
      />
    </motion.div>
  );
}


/* ─── VMV CARD ─────────────────────────────────────────────────────────────── */
function VMVCard({ icon: Icon, title, text, isMiddle }) {
  const cardRef = useRef(null);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -8,
        transition: { type: 'spring', stiffness: 300, damping: 20 },
      }}
      className="group relative flex flex-col items-center text-center px-8 py-10 rounded-2xl overflow-hidden"
      style={{
        background: '#ffffff',
        border: isMiddle ? '1px solid rgba(14,107,168,0.28)' : '1px solid rgba(15,23,42,0.08)',
        backdropFilter: 'blur(16px)',
        boxShadow: isMiddle
          ? '0 8px 48px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1)'
          : '0 4px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)',
      }}
    >
      {/* Top ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top, rgba(14,107,168,0.15) 0%, transparent 70%)',
        }}
      />

      {/* Hover glow overlay */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500 rounded-2xl"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(14,107,168,0.15) 0%, transparent 65%)',
        }}
      />

      {/* Icon container */}
      <motion.div
        whileHover={{ scale: 1.12, rotate: 8 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="relative mb-6 flex-shrink-0 w-20 h-20 flex items-center justify-center rounded-full"
        style={{
          background: 'linear-gradient(145deg, rgba(14,107,168,0.25), rgba(14,107,168,0.1))',
          border: '2px solid rgba(96,191,255,0.3)',
          boxShadow: '0 8px 32px rgba(14,107,168,0.25)',
        }}
      >
        {/* Inner breathing glow */}
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 2.5, repeat: Infinity, repeatType: 'reverse' }}
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(96,191,255,0.2) 0%, transparent 70%)',
          }}
        />
        <Icon size={32} className="text-[#0E6BA8] relative z-10" strokeWidth={1.5} />
      </motion.div>

      {/* Title */}
      <h3
        className="text-slate-900 text-xl font-bold mb-4 tracking-tight transition-colors duration-300 group-hover:text-[#0E6BA8]"
        style={{ fontFamily: "'Syne', sans-serif" }}
      >
        {title}
      </h3>

      {/* Body text */}
      <p
        className="text-slate-600 text-sm leading-relaxed"
        style={{
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {text}
      </p>

      {/* Bottom shimmer bar on hover */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        whileHover={{ width: '60%', opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(14,107,168,0.6), transparent)',
        }}
      />
    </motion.div>
  );
}

const FRAME_SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80",
    alt: "Team working together around a table",
  },
  {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
    alt: "Product team gathered around a laptop",
  },
  {
    src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1400&q=80",
    alt: "Colleagues in a planning meeting",
  },
  {
    src: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1400&q=80",
    alt: "Team discussing work at a shared desk",
  },
  {
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=80",
    alt: "Workshop session with laptops open",
  },
];

const SLIDE_MS = 4600;

function FrameCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduced) return undefined;
    const timer = setTimeout(() => {
      setIndex((current) => (current + 1) % FRAME_SLIDES.length);
    }, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [index, paused]);

  return (
    <div
      className="ac-slides"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {FRAME_SLIDES.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          className={i === index ? "is-active" : ""}
        />
      ))}
      <div className="ac-progress" aria-hidden="true">
        <span key={index} style={{ animationPlayState: paused ? "paused" : "running" }} />
      </div>
      <div className="ac-dots" role="tablist" aria-label="Team photos">
        {FRAME_SLIDES.map((slide, i) => (
          <button
            key={slide.alt}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={slide.alt}
            className={i === index ? "is-active" : ""}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}

const About2 = () => {
  const navigate = useNavigate();
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = root.querySelectorAll(".ac-reveal");
    if (reduced) {
      gsap.set(nodes, { opacity: 1, clearProps: "transform" });
      return undefined;
    }

    let played = false;
    let floatTween;
    const play = () => {
      if (played) return;
      played = true;
      const frame = root.querySelector(".ac-frame");
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(root.querySelectorAll(".ac-title"), { opacity: 1, y: 0, duration: 0.85, stagger: 0.08 }, 0.1)
        .to(frame, { opacity: 1, y: 0, rotationX: 2, rotationY: -5, rotationZ: 0, scale: 1, duration: 1.25, ease: "power3.inOut" }, 0.35)
        .to(root.querySelectorAll(".ac-copy"), { opacity: 1, y: 0, duration: 0.7 }, 0.45)
        .to(root.querySelectorAll(".ac-card"), { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.6, stagger: 0.12 }, 0.95)
        .to(root.querySelectorAll(".ac-stat"), { opacity: 1, y: 0, duration: 0.45, stagger: 0.1 }, 1.15);
      tl.add(() => {
        floatTween = gsap.to(frame, { y: -12, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) play();
    }, { threshold: 0.08 });
    observer.observe(root);

    const stage = root.querySelector(".ac-stage");
    const onMove = (event) => {
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      gsap.to(root.querySelector(".ac-frame"), {
        rotationY: -5 + x * 4,
        rotationX: 2 - y * 3,
        duration: 0.7,
        ease: "power2.out",
        overwrite: "auto",
      });
    };
    stage.addEventListener("pointermove", onMove);

    return () => {
      observer.disconnect();
      stage.removeEventListener("pointermove", onMove);
      if (floatTween) floatTween.kill();
      gsap.killTweensOf(nodes);
    };
  }, []);

  const features = [
    { icon: Brain,  title: 'AI-Powered Intelligence',    desc: 'Intelligent automation baked into every layer of your product.',  delay: 0.1 },
    { icon: Layers, title: 'Scalable SaaS Architecture', desc: 'From MVP to enterprise — built to grow without breaking.',         delay: 0.2 },
    { icon: Rocket, title: 'Rapid Delivery',             desc: 'Structured sprints, fast iteration, shipped on time.',             delay: 0.3 },
    { icon: Users,  title: 'Expert Team',                desc: '25+ engineers, designers, and AI specialists in your corner.',     delay: 0.4 },
  ];

  const stats = [
    { number: 3,  suffix: '+', label: 'Years Experience',    icon: Rocket,       color: '#0876BD', delay: 0.1 },
    { number: 50, suffix: '+', label: 'Projects Delivered',  icon: Layers,       color: '#EF202B', delay: 0.2 },
    { number: 25, suffix: '+', label: 'Team Members',        icon: Users,        color: '#087FD2', delay: 0.3 },
    { number: 98, suffix: '%', label: 'Client Satisfaction', icon: CheckCircle2, color: '#EF202B', delay: 0.4 },
  ];

  const vmv = [
    {
      icon: Eye,
      title: 'OUR Vision',
      text: "AiMantra's aim is to be known as a global leader in providing innovative, trustworthy and high-quality IT solutions. We aim to provide businesses of all sizes and sectors with cutting-edge technology that optimises operation, enhances the customer experience, and encourages growth.",
    },
    {
      icon: Target,
      title: 'OUR Mission',
      text: "AiMantra's mission is to redefine industries through the power of artificial intelligence. Committed to innovation and excellence, we strive to provide tailored solutions that empower businesses and enhance user experiences. Guided by a vision of a smarter, more connected world, our mission is to shape the future of AI technology.",
    },
    {
      icon: Star,
      title: 'OUR Value',
      text: "At AiMantra, our core values drive our commitment to excellence. We prioritize innovation, integrity, and client satisfaction, delivering AI solutions with precision and reliability.enhances the customer experience, and encourages growth.",
    },
  ];

  return (
    <>
      <section id="about" ref={sectionRef} className="ac-section">
        <div className="ac-inner">
          <div className="ac-head">
            <div>
              <p className="ac-kicker ac-reveal ac-title">01 — About AiMantra</p>
              <h2 className="ac-reveal ac-title">
                Turning AI ideas
                <br />
                into <span>intelligent</span>
                <br />
                systems.
              </h2>
            </div>
            <p className="ac-aside ac-reveal ac-title">
              Platforms, automation, and SaaS products — designed with care and built to scale.
            </p>
          </div>

          <div className="ac-grid">
            <div className="ac-stage">
              <div className="ac-frame ac-reveal">
                <FrameCarousel />
              </div>
              <div className="ac-stats">
                {[
                  ["50+", "Projects shipped"],
                  ["25+", "Specialists"],
                  ["98%", "Client satisfaction"],
                ].map(([value, label]) => (
                  <div className="ac-stat ac-reveal" key={label}>
                    <strong>{value}</strong>
                    <small>{label}</small>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="ac-lead ac-reveal ac-copy">
                AI Mantra builds intelligent platforms, automation systems, and scalable SaaS products designed to transform businesses from the ground up.
              </p>
              <p className="ac-sub ac-reveal ac-copy">
                From HRMS and analytics platforms to AI-powered enterprise tools, we help startups and enterprises turn ambitious ideas into products that ship.
              </p>
              <div className="ac-cards">
                {features.map((feature, index) => (
                  <div className="ac-card ac-reveal" key={feature.title}>
                    <span>0{index + 1}</span>
                    <div>
                      <b>{feature.title}</b>
                      <small>{feature.desc}</small>
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" className="ac-more ac-reveal ac-copy" onClick={() => navigate("/about")}>
                Learn more <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>
      <style>{`
        .ac-section{position:relative;overflow:hidden;color:#101828;padding:88px var(--am-gutter, clamp(18px, 4vw, 56px)) 48px;background:#f7f8fb;scroll-margin-top:96px}
        .ac-section::before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background:linear-gradient(105deg, rgba(247,248,251,.94) 0%, rgba(247,248,251,.8) 42%, rgba(247,248,251,.46) 100%)}
        .ac-inner{position:relative;z-index:2;width:100%;margin:0 auto}
        .ac-head{display:flex;justify-content:space-between;gap:40px;align-items:flex-end;border-bottom:1px solid rgba(15,23,42,.08);padding-bottom:32px}
        .ac-kicker{margin:0 0 16px;color:#0E6BA8;font-size:11px;font-weight:650;letter-spacing:.32em;text-transform:uppercase}
        .ac-head h2{margin:0;font-family:'Syne',sans-serif;font-size:clamp(42px,5vw,68px);line-height:.92;letter-spacing:-.055em;font-weight:750;color:#0b1224}
        .ac-head h2 span{color:#0E6BA8}
        .ac-aside{max-width:260px;margin:0 0 6px;color:#475569;font-size:15px;line-height:1.7}
        .ac-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:64px;align-items:center;margin-top:40px}
        .ac-stage{position:relative;min-height:0;perspective:1400px}
        .ac-frame{position:relative;border-radius:22px;padding:8px;background:linear-gradient(180deg,#fff,#f3f6fb);border:1px solid rgba(255,255,255,.85);box-shadow:0 36px 70px -40px rgba(15,23,42,.45);transform:rotateX(2deg) rotateY(-5deg);transform-style:preserve-3d}
        .ac-slides{position:relative;height:400px;border-radius:16px;overflow:hidden}
        .ac-slides img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.08);transition:opacity .9s ease, transform 5.4s ease}
        .ac-slides img.is-active{opacity:1;transform:scale(1)}
        .ac-progress{position:absolute;top:16px;left:18px;right:18px;z-index:2;height:2px;border-radius:99px;background:rgba(255,255,255,.35);overflow:hidden}
        .ac-progress span{display:block;height:100%;width:100%;transform-origin:left;background:#fff;animation:ac-fill 4.6s linear forwards}
        .ac-dots{position:absolute;top:28px;right:18px;z-index:2;display:flex;gap:6px}
        .ac-dots button{width:7px;height:7px;padding:0;border:0;border-radius:99px;background:rgba(255,255,255,.55);cursor:pointer}
        .ac-dots button.is-active{width:22px;background:#fff}
        .ac-stats{display:grid;grid-template-columns:repeat(3,1fr);margin-top:18px}
        .ac-stat{padding:0 18px;border:0;border-left:1px solid rgba(15,23,42,.1);border-radius:0;background:transparent;box-shadow:none;color:#18213b}
        .ac-stat:first-child{padding-left:2px;border-left:0}
        .ac-stat strong{display:block;font-family:'Syne',sans-serif;font-size:26px;letter-spacing:-.04em;color:#0b1224}
        .ac-stat small{display:block;margin-top:4px;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#64748b}
        .ac-lead{margin:0;max-width:46ch;color:#1e293b;font-size:17px;line-height:1.65}
        .ac-sub{margin:14px 0 0;max-width:48ch;color:#64748b;font-size:14.5px;line-height:1.7}
        .ac-cards{display:grid;gap:0;margin-top:28px;border-top:1px solid rgba(15,23,42,.08)}
        .ac-card{display:grid;grid-template-columns:36px 1fr;gap:14px;align-items:start;padding:16px 0;border:0;border-bottom:1px solid rgba(15,23,42,.08);border-radius:0;background:transparent;box-shadow:none;color:#0b1224}
        .ac-card>span{color:#0E6BA8;font-size:12px;font-weight:700;letter-spacing:.14em;padding-top:3px}
        .ac-card b{display:block;font-size:15px;letter-spacing:-.02em}
        .ac-card small{display:block;margin-top:4px;color:#64748b;font-size:13px;line-height:1.5}
        .ac-more{margin-top:26px;border:1px solid rgba(15,23,42,.16);border-radius:999px;padding:12px 20px;color:#0b1224;font-weight:650;letter-spacing:.01em;cursor:pointer;background:transparent;box-shadow:none;transition:background-color .25s ease,color .25s ease}
        .ac-more:hover{background:#0b1224;color:#fff}
        .ac-reveal{opacity:0}
        .ac-title{transform:translateY(18px)}
        .ac-frame{opacity:0;transform:translateY(28px) scale(.92)}
        .ac-card{transform:translate(18px,12px) scale(.96)}
        .ac-stat{transform:translateY(12px)}
        @keyframes ac-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
        @media(max-width:900px){.ac-section{padding:56px var(--am-gutter, 18px) 32px}.ac-head,.ac-grid{display:block}.ac-aside{margin-top:16px}.ac-stage{min-height:0;margin:32px 0}.ac-slides{height:260px}.ac-frame{transform:none}.ac-stat{padding:0 12px}}
        @media(prefers-reduced-motion:reduce){.ac-reveal,.ac-frame,.ac-card,.ac-stat,.ac-title{opacity:1!important;transform:none!important}.ac-slides img{transition:none}.ac-progress{display:none}}
      `}</style>
    </>
  )
}

export default About2
