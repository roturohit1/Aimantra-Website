"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link } from "../../../navigation";
import {
  Users, Clock, BarChart3, Shield, Zap, Star,
  ArrowRight, ChevronLeft, ChevronRight,
  Briefcase, TrendingUp, Award, HeartHandshake,
  UserCheck, DollarSign, Sparkles, Play, Eye
} from "lucide-react";

/* ─── COUNTER ─────────────────────────────────────────────────────────────── */
function Counter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        let n = 0;
        const end = parseInt(target);
        const step = Math.ceil(end / 75);
        const t = setInterval(() => {
          n += step;
          if (n >= end) { n = end; clearInterval(t); }
          setCount(n);
        }, 20);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

/* ─── HERO ─────────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative bg-[#F7F8FB] text-slate-900 overflow-hidden lg:min-h-[calc(100vh-72px)] flex items-center">
      {/* dot grid */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(rgba(30,111,217,0.18) 1px, transparent 1px)', backgroundSize: '44px 44px' }} />
      {/* glow blobs */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(30,111,217,0.22) 0%, transparent 70%)' }} />
      <div className="absolute -bottom-24 -right-24 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,158,255,0.13) 0%, transparent 70%)' }} />

      <div className="am-frame relative py-14 sm:py-20 lg:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left */}
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest mb-8 uppercase"
              style={{ background: '#1E6FD9', color: '#fff' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> Products
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="text-[2.75rem] sm:text-6xl md:text-7xl font-black leading-[1.04] tracking-tight mb-6"
              style={{ fontFamily: "'Syne', sans-serif" }}>
              AiMantra <span className="text-slate-900">HR</span><br />
              <span style={{ color: '#1E6FD9' }}>Management</span><br />System
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-slate-600 text-lg mb-10 leading-relaxed max-w-lg"
              style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Automate HR processes, improve employee engagement, and gain valuable insights with our AI-powered HRMS platform.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }} className="flex flex-wrap gap-4">
              <Link to="/contact" className="group flex items-center gap-3 px-8 py-4 rounded-full font-bold text-sm text-white transition-all duration-300 hover:brightness-110"
                style={{ background: '#1E6FD9', boxShadow: '0 0 28px rgba(30,111,217,0.45)' }}>
                Contact Us <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link to="/contact" className="flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-sm text-slate-800 border border-slate-300 hover:border-slate-500 transition-all duration-300">
                <Play size={15} style={{ color: '#3B9EFF' }} /> Watch Demo
              </Link>
            </motion.div>
          </div>

          {/* Right — WHITE dashboard card */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
            className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl"
              style={{ background: '#fff', border: '1.5px solid rgba(30,111,217,0.2)' }}>
              {/* browser bar */}
              <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-100">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-3 text-xs text-gray-400 font-medium">AiMantra HRMS — Dashboard</span>
                <div className="ml-auto px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: '#1E6FD9' }}>Apply</div>
              </div>
              <div className="p-5 space-y-4">
                {/* Stat tiles */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { l: 'Total',     v: '148', bg: '#EFF6FF', bd: '#BFDBFE', tx: '#1E6FD9' },
                    { l: 'Active',    v: '132', bg: '#F0FDF4', bd: '#BBF7D0', tx: '#16A34A' },
                    { l: 'Onboard',   v: '6',   bg: '#FFFBEB', bd: '#FDE68A', tx: '#D97706' },
                    { l: 'Separated', v: '10',  bg: '#FFF1F2', bd: '#FECDD3', tx: '#E11D48' },
                  ].map(s => (
                    <div key={s.l} className="rounded-xl p-3 text-center"
                      style={{ background: s.bg, border: `1px solid ${s.bd}` }}>
                      <div className="text-xl font-black" style={{ color: s.tx }}>{s.v}</div>
                      <div className="text-[10px] text-gray-500 mt-0.5">{s.l}</div>
                    </div>
                  ))}
                </div>
                {/* Charts row */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl p-4 bg-gray-50 border border-gray-100">
                    <div className="text-xs font-bold text-gray-600 mb-3">Attendance Today</div>
                    <div className="flex items-end gap-1 h-12">
                      {[65, 80, 50, 90, 100, 70, 55].map((h, i) => (
                        <div key={i} className="flex-1 rounded-sm"
                          style={{ height: `${h}%`, background: i === 4 ? '#1E6FD9' : '#BFDBFE' }} />
                      ))}
                    </div>
                    <div className="mt-2 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-green-500" />
                      <span className="text-[10px] text-gray-400">83% Present</span>
                    </div>
                  </div>
                  <div className="rounded-xl p-4 bg-gray-50 border border-gray-100">
                    <div className="text-xs font-bold text-gray-600 mb-3">Career Stats</div>
                    <div className="space-y-2">
                      {[
                        { l: 'Resume Shortlisting', w: '80%', c: '#1E6FD9' },
                        { l: 'Interviews',          w: '55%', c: '#D97706' },
                        { l: 'Onboarding',          w: '30%', c: '#16A34A' },
                      ].map(r => (
                        <div key={r.l}>
                          <span className="text-[10px] text-gray-500">{r.l}</span>
                          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden mt-0.5">
                            <div className="h-full rounded-full" style={{ width: r.w, background: r.c }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Tasks */}
                <div className="rounded-xl p-4 bg-gray-50 border border-gray-100">
                  <div className="text-xs font-bold text-gray-600 mb-3">Your Tasks</div>
                  <div className="space-y-2">
                    {[
                      { t: 'Investment Declaration Form', s: 'Pending',     c: '#D97706', bg: '#FFFBEB' },
                      { t: 'Q3 Performance Reviews',     s: 'In Progress', c: '#1E6FD9', bg: '#EFF6FF' },
                      { t: 'Payroll Processing — June',  s: 'Completed',   c: '#16A34A', bg: '#F0FDF4' },
                    ].map(tk => (
                      <div key={tk.t} className="flex items-center justify-between">
                        <span className="text-[11px] text-gray-700 truncate">{tk.t}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full ml-2 font-semibold flex-shrink-0"
                          style={{ color: tk.c, background: tk.bg }}>{tk.s}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* floating badges */}
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="absolute -right-5 top-14 flex items-center gap-3 px-4 py-3 rounded-2xl"
              style={{ background: '#fff', border: '1.5px solid #BFDBFE', boxShadow: '0 8px 32px rgba(30,111,217,0.2)' }}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: '#EFF6FF' }}>
                <TrendingUp size={16} style={{ color: '#1E6FD9' }} />
              </div>
              <div>
                <div className="font-black text-sm text-gray-900">+24%</div>
                <div className="text-[10px] text-gray-400">Productivity</div>
              </div>
            </motion.div>
            <motion.div animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.6 }}
              className="absolute -left-5 bottom-16 flex items-center gap-3 px-4 py-3 rounded-2xl"
              style={{ background: '#fff', border: '1.5px solid #BBF7D0', boxShadow: '0 8px 32px rgba(22,163,74,0.15)' }}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: '#F0FDF4' }}>
                <UserCheck size={16} style={{ color: '#16A34A' }} />
              </div>
              <div>
                <div className="font-black text-sm text-gray-900">98%</div>
                <div className="text-[10px] text-gray-400">Satisfaction</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── FEATURES  (BLUE bg → WHITE cards) ─────────────────────────────────────── */
function Features() {
  const features = [
    { icon: UserCheck,   title: "Employee Self-Service Portal",     desc: "Empower employees to manage profiles, leave requests, documents and payslips — anytime, anywhere." },
    { icon: Users,       title: "Recruitment & Applicant Tracking", desc: "AI-driven applicant tracking, automated screening, and collaborative interview pipelines." },
    { icon: TrendingUp,  title: "Performance Management",           desc: "Set goals, track KPIs, run 360° reviews, and build high-performing teams with real-time feedback." },
    { icon: Clock,       title: "Time & Attendance Tracking",       desc: "Geo-fenced check-ins, shift scheduling, overtime tracking, and automated attendance reports." },
    { icon: DollarSign,  title: "Payroll Processing",               desc: "Automated payroll computation, tax compliance, and one-click salary disbursements with full audit trail." },
    { icon: BarChart3,   title: "Analytics & Reporting",            desc: "Powerful dashboards and custom reports to surface workforce insights and drive strategic decisions." },
  ];

  return (
    <section className="relative overflow-hidden py-24" style={{ background: '#1E6FD9' }}>
      {/* light dot pattern on blue */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.13) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="am-frame relative">
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest mb-6 uppercase text-white"
            style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.4)' }}>
            <Sparkles size={12} /> Features
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-4xl md:text-6xl font-black leading-tight text-white"
            style={{ fontFamily: "'Syne', sans-serif" }}>
            Powerful Features,<br />
            <span style={{ color: '#000' }}>Real Results</span>
          </motion.h2>
          <div className="mx-auto h-0.5 w-24 mt-6 rounded-full bg-white/30" />
        </div>

        {/* WHITE feature cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div key={f.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              className="group relative rounded-2xl p-7 bg-white cursor-pointer transition-all duration-300 hover:-translate-y-1"
              style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.14)' }}
              whileHover={{ boxShadow: '0 12px 40px rgba(0,0,0,0.22)' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: '#EFF6FF', border: '1px solid #BFDBFE' }}>
                <f.icon size={22} style={{ color: '#1E6FD9' }} strokeWidth={1.5} />
              </div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="text-gray-900 font-bold text-base leading-tight" style={{ fontFamily: "'Syne', sans-serif" }}>
                  {f.title}
                </h3>
                <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: '#1E6FD9' }}>
                  <ArrowRight size={13} className="text-white" />
                </div>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                {f.desc}
              </p>
              {/* bottom blue accent bar */}
              <div className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{ background: '#1E6FD9' }} />
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mt-14">
          <Link to="/contact" className="group inline-flex items-center gap-3 px-10 py-4 rounded-full font-bold text-[#1E6FD9] bg-white text-sm hover:shadow-2xl transition-all duration-300"
            style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
            Contact Us <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── STATS  (BLACK bg → blue numbers) ──────────────────────────────────────── */
function Stats() {
  const stats = [
    { n: 148, s: '+',  l: 'Companies Onboarded', icon: Briefcase,  c: '#1E6FD9' },
    { n: 98,  s: '%',  l: 'Client Satisfaction', icon: Star,        c: '#3B9EFF' },
    { n: 50,  s: 'K+', l: 'Employees Managed',   icon: Users,       c: '#fff' },
    { n: 40,  s: '%',  l: 'HR Cost Reduction',   icon: TrendingUp,  c: '#3B9EFF' },
  ];

  return (
    <section className="relative bg-[#F7F8FB] py-20 text-slate-900 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#1E6FD9] to-transparent" />
      <div className="am-frame relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {stats.map((s, i) => (
            <motion.div key={s.l}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="group flex flex-col items-center gap-2 p-7 rounded-2xl transition-all duration-300 cursor-default"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              whileHover={{ borderColor: '#1E6FD9', background: 'rgba(30,111,217,0.07)' }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-1"
                style={{ background: 'rgba(30,111,217,0.18)', border: '1px solid rgba(30,111,217,0.4)' }}>
                <s.icon size={18} style={{ color: s.c }} />
              </div>
              <div className="text-4xl md:text-5xl font-black leading-none"
                style={{ color: s.c, fontFamily: "'Syne', sans-serif" }}>
                <Counter target={s.n} suffix={s.s} />
              </div>
              <p className="text-gray-500 text-xs tracking-widest uppercase text-center">{s.l}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#1E6FD9] to-transparent" />
    </section>
  );
}

/* ─── CLIENTS  (BLUE bg → white type) ───────────────────────────────────────── */
function Clients() {
  const [active, setActive] = useState(0);
  const testimonials = [
    { q: "At AiMantra, we take part in delivering exceptional services that resonate with excellence, ensuring our success is priority.", a: "Rajesh Kumar", r: "HR Director, TechNova" },
    { q: "AiMantra's HRMS transformed our entire onboarding flow. We cut administrative time by 60% and our team couldn't be happier.", a: "Priya Sharma", r: "People Ops Head, FinBridge" },
    { q: "The analytics feature alone gave us insights we never had before. We now make strategic decisions backed by real data.", a: "Anil Mehta", r: "CEO, ScaleUp Ventures" },
  ];
  const logos = ["TechNova", "FinBridge", "ScaleUp", "CloudVex", "DataPulse"];

  return (
    <section className="relative py-24 text-white overflow-hidden" style={{ background: '#1E6FD9' }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="am-frame relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left */}
          <div>
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-5xl md:text-6xl font-black leading-tight mb-4"
              style={{ fontFamily: "'Syne', sans-serif" }}>
              Meet Our<br /><span style={{ color: '#000' }}>Clients</span>
            </motion.h2>
            <p className="text-white/70 mb-8">We have been working with clients around the world</p>
            <div className="flex gap-3">
              <button type="button" aria-label="Previous testimonial" onClick={() => setActive(p => (p - 1 + testimonials.length) % testimonials.length)}
                className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/10 transition-all text-white">
                <ChevronLeft size={18} />
              </button>
              <button type="button" aria-label="Next testimonial" onClick={() => setActive(p => (p + 1) % testimonials.length)}
                className="w-12 h-12 rounded-full flex items-center justify-center bg-white hover:brightness-90 transition-all"
                style={{ color: '#1E6FD9' }}>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
          {/* Right */}
          <div>
            <div className="text-7xl font-black leading-none mb-2 opacity-25" style={{ fontFamily: "Georgia, serif" }}>"</div>
            <AnimatePresence mode="wait">
              <motion.div key={active}
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}>
                <p className="text-2xl md:text-3xl font-bold leading-relaxed mb-6 text-white"
                  style={{ fontFamily: "'Syne', sans-serif" }}>
                  {testimonials[active].q}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white font-bold text-sm">
                    {testimonials[active].a[0]}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{testimonials[active].a}</div>
                    <div className="text-white/60 text-xs">{testimonials[active].r}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="flex gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button key={i} type="button" aria-label={`Show testimonial ${i + 1}`} aria-current={i === active ? "true" : undefined} onClick={() => setActive(i)}
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{ width: i === active ? 32 : 12, background: i === active ? '#fff' : 'rgba(255,255,255,0.3)' }} />
              ))}
            </div>
          </div>
        </div>

        {/* Logo strip */}
        <div className="text-center">
          <p className="text-white/50 text-xs tracking-[0.2em] uppercase mb-8">Who we've helped</p>
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {logos.map((l, i) => (
              <motion.div key={l} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.09 }}
                className="text-white/40 hover:text-white transition-colors duration-300 font-black text-sm tracking-widest uppercase">
                {l}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── WHY CHOOSE US  (BLACK bg → WHITE cards) ───────────────────────────────── */
function WhyChooseUs() {
  const items = [
    { icon: Eye,            title: "Attention to Details",         desc: "Every aspect of our AI solutions is crafted meticulously — from coding to deployment, precision meets innovation." },
    { icon: Users,          title: "Highly Qualified Team",        desc: "Deep AI expertise and industry knowledge drive every project to excellence through highly efficient teamwork." },
    { icon: Sparkles,       title: "The Culture",                  desc: "Innovation, collaboration, and passion for AI excellence — our culture shapes the future of HR technology." },
    { icon: Award,          title: "Trusted by 100+ Clients",      desc: "Proven track record with 100+ satisfied clients showcasing unparalleled reliability and transformative solutions." },
    { icon: HeartHandshake, title: "Long-term Relations",          desc: "We believe in cultivating lasting partnerships — building trust and creating evolving value together." },
    { icon: Shield,         title: "Excellent Quality & Delivery", desc: "Excellence is our standard. Unparalleled quality and on-time delivery that exceeds your expectations every time." },
  ];

  return (
    <section className="relative bg-[#F7F8FB] text-slate-900 py-24 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(rgba(30,111,217,0.12) 1px, transparent 1px)', backgroundSize: '44px 44px' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(30,111,217,0.09) 0%, transparent 70%)' }} />

      <div className="am-frame relative">
        <div className="text-center mb-16">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black leading-tight"
            style={{ fontFamily: "'Syne', sans-serif" }}>
            Why <span style={{ color: '#1E6FD9' }}>Choose Us</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-slate-600 mt-4 text-base">
            Why AiMantra Ranks Top Among Leading Web & App Development Companies
          </motion.p>
          <div className="mx-auto h-0.5 w-24 mt-5 rounded-full"
            style={{ background: 'linear-gradient(90deg, transparent, #1E6FD9, transparent)' }} />
        </div>

        {/* Two-column WHITE cards */}
        <div className="grid lg:grid-cols-2 gap-5">
          {[items.slice(0, 3), items.slice(3)].map((col, ci) => (
            <div key={ci} className="flex flex-col gap-5">
              {col.map((item, i) => (
                <motion.div key={item.title}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="group relative rounded-2xl overflow-hidden bg-white transition-all duration-300 hover:-translate-y-1"
                  style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.25)' }}
                  whileHover={{ boxShadow: '0 10px 40px rgba(30,111,217,0.25)' }}>
                  {/* blue left accent bar */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: '#1E6FD9' }} />
                  <div className="p-6 flex gap-5 items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ background: '#EFF6FF', border: '1px solid #BFDBFE' }}>
                      <item.icon size={22} style={{ color: '#1E6FD9' }} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-bold text-base mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
                        {item.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA  (BLUE bg → WHITE button) ─────────────────────────────────────────── */
function CTA() {
  return (
    <section className="relative py-24 text-white overflow-hidden" style={{ background: '#1E6FD9' }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'rgba(0,0,0,0.16)', filter: 'blur(60px)' }} />

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
          <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mx-auto mb-8"
            style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.18)' }}>
            <Zap size={30} style={{ color: '#1E6FD9' }} />
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight text-white"
            style={{ fontFamily: "'Syne', sans-serif" }}>
            Ready to Transform<br />
            <span style={{ color: '#000' }}>Your HR Operations?</span>
          </h2>
          <p className="text-white/75 mb-10 text-lg leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Join 100+ companies already using AiMantra HRMS to streamline their workforce management and unlock growth.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="group flex items-center gap-3 px-10 py-4 rounded-full font-bold text-[#1E6FD9] bg-white text-sm hover:shadow-2xl transition-all duration-300"
              style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.18)' }}>
              Get Started Free
              <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link to="/contact" className="flex items-center gap-3 px-10 py-4 rounded-full font-semibold text-sm text-white border border-white/40 hover:bg-white/10 transition-all duration-300">
              Schedule Demo
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── ROOT ──────────────────────────────────────────────────────────────────── */
export default function HRMSPage() {
  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #000; }
        ::-webkit-scrollbar-thumb { background: #1E6FD9; border-radius: 3px; }
      `}</style>

      <Hero />        {/* BLACK bg, WHITE card dashboard, blue accents */}
      <Features />    {/* BLUE bg, WHITE feature cards */}
      <Stats />       {/* BLACK bg, blue number counters */}
      <Clients />     {/* BLUE bg, white testimonials */}
      <WhyChooseUs /> {/* BLACK bg, WHITE cards with blue icon boxes */}
      <CTA />         {/* BLUE bg, white CTA button */}
    </>
  );
}
