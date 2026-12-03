"use client";

import React, { useState, useEffect, useRef } from "react";
import { sendLead } from "../../axios";
import { SITE } from "../../config";

/* ─── TYPEWRITER HOOK ─── */
function useTypewriter(words, speed = 80, pause = 2200) {
  const [display, setDisplay] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  useEffect(() => {
    const word = words[wordIndex % words.length];
    let timeout;
    if (isTyping) {
      if (display.length < word.length) {
        timeout = setTimeout(() => setDisplay(word.slice(0, display.length + 1)), speed);
      } else {
        timeout = setTimeout(() => setIsTyping(false), pause);
      }
    } else {
      if (display.length > 0) {
        timeout = setTimeout(() => setDisplay(display.slice(0, -1)), speed / 2);
      } else {
        setWordIndex((p) => p + 1);
        setIsTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [display, isTyping, wordIndex, words, speed, pause]);
  return display;
}

function HollowWord({ text }) {
  return (
    <span className="ct-hollow" aria-label={text}>
      {[...text].map((ch, i) => (
        <span key={`${ch}-${i}`} className="ct-hollow-ch" aria-hidden="true">
          {ch}
        </span>
      ))}
    </span>
  );
}

/* ─── COUNTER ─── */
function Counter({ to, suffix = "" }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const done = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true;
        let cur = 0;
        const step = Math.ceil(to / 40);
        const id = setInterval(() => {
          cur = Math.min(cur + step, to);
          setValue(cur);
          if (cur >= to) clearInterval(id);
        }, 30);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref}>{value}{suffix}</span>;
}

/* ─── GLOW BUTTON ─── */
function GlowButton({ loading }) {
  return (
    <button
      type="submit"
      disabled={loading}
      style={{
        width: "100%",
        padding: "16px 32px",
        borderRadius: "14px",
        border: "1px solid rgba(56,189,248,0.3)",
        cursor: loading ? "not-allowed" : "pointer",
        background: loading
          ? "rgba(14,107,168,0.2)"
          : "linear-gradient(135deg, #0876BD 0%, #087FD2 100%)",
        color: "#fff",
        fontFamily: "'Syne', sans-serif",
        fontWeight: 800,
        fontSize: "14px",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
        position: "relative",
        overflow: "hidden",
        transition: "all 0.3s ease",
        boxShadow: loading ? "none" : "0 12px 28px -10px rgba(14,107,168,0.65)",
      }}
      onMouseEnter={e => {
        if (!loading) e.currentTarget.style.boxShadow = "0 18px 36px -12px rgba(14,107,168,0.75)";
      }}
      onMouseLeave={e => {
        if (!loading) e.currentTarget.style.boxShadow = "0 12px 28px -10px rgba(14,107,168,0.65)";
      }}
    >
      {loading ? (
        <>
          <span style={{
            width: 16, height: 16,
            border: "2px solid rgba(255,255,255,0.3)",
            borderTop: "2px solid #fff",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
            display: "inline-block",
          }} />
          Sending…
        </>
      ) : (
        "Send Message ↗"
      )}
    </button>
  );
}

/* ─── FLOATING PARTICLE ─── */
function Particle({ style }) {
  return (
    <div style={{
      position: "absolute",
      width: 2,
      height: 2,
      borderRadius: "50%",
      background: "rgba(56,189,248,0.6)",
      animation: "floatUp 6s ease-in-out infinite",
      ...style,
    }} />
  );
}

/* ─── MAIN CONTACT ─── */
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", source: "", message: "" });
  const [focused, setFocused] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mailtoMode, setMailtoMode] = useState(false);
  const orbOneRef = useRef(null);
  const orbTwoRef = useRef(null);

  const typed = useTypewriter(["great ideas.", "bold visions.", "real results.", "your project."]);

  // Background orbs drift with the cursor. Updated directly on the DOM once
  // per frame (instead of React state on every mousemove, which re-rendered
  // the whole page), and skipped on touch devices / reduced motion.
  useEffect(() => {
    const mm = window.matchMedia;
    if (!mm || !mm("(hover: hover) and (pointer: fine)").matches) return undefined;
    if (mm("(prefers-reduced-motion: reduce)").matches) return undefined;
    let frame = 0;
    let x = 0.5;
    let y = 0.5;
    const apply = () => {
      frame = 0;
      if (orbOneRef.current) {
        orbOneRef.current.style.left = `${4 + x * 18}%`;
        orbOneRef.current.style.top = `${-10 + y * 15}%`;
      }
      if (orbTwoRef.current) {
        orbTwoRef.current.style.right = `${4 + (1 - x) * 15}%`;
        orbTwoRef.current.style.bottom = `${-5 + y * 12}%`;
      }
    };
    const onMove = (e) => {
      x = e.clientX / window.innerWidth;
      y = e.clientY / window.innerHeight;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { mode } = await sendLead("contact", form);
      setMailtoMode(mode === "mailto");
      setSubmitted(true);
    } catch (err) {
      console.error("Contact form error:", err);
      setError(`Something went wrong sending your message. Please try again or email us at ${SITE.email}.`);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setSubmitted(false);
    setForm({ name: "", email: "", company: "", source: "", message: "" });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const inputStyle = (name) => ({
    width: "100%",
    padding: "14px 16px",
    borderRadius: "12px",
    border: `1.5px solid ${focused === name ? "#0876BD" : "rgba(15,23,42,0.14)"}`,
    background: "var(--am-card)",
    color: "var(--am-ink)",
    fontSize: "14px",
    fontFamily: "'DM Sans', sans-serif",
    outline: "none",
    boxSizing: "border-box",
    transition: "all 0.25s ease",
    boxShadow: focused === name ? "0 0 0 4px rgba(14,107,168,0.14)" : "none",
  });

  const labelStyle = {
    display: "block",
    fontSize: "10px",
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "#0876BD",
    marginBottom: "8px",
    fontFamily: "'Space Mono', monospace",
    opacity: 0.85,
  };

  const particles = [
    { left: "10%", top: "20%", animationDelay: "0s", animationDuration: "7s" },
    { left: "80%", top: "15%", animationDelay: "1s", animationDuration: "9s" },
    { left: "55%", top: "60%", animationDelay: "2s", animationDuration: "6s" },
    { left: "30%", top: "75%", animationDelay: "3s", animationDuration: "8s" },
    { left: "90%", top: "50%", animationDelay: "0.5s", animationDuration: "7.5s" },
    { left: "5%", top: "65%", animationDelay: "2.5s", animationDuration: "10s" },
  ];

  return (
    <main style={{
      minHeight: "100vh",
      background: "transparent",
      color: "var(--am-ink)",
      fontFamily: "'DM Sans', sans-serif",
      position: "relative",
      overflowX: "hidden",
    }}>

      {/* ── Styles ── */}
      <style>{`

        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes floatUp {
          0%, 100% { transform: translateY(0px) scale(1); opacity: 0.6; }
          50% { transform: translateY(-20px) scale(1.5); opacity: 1; }
        }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes pulse { 0%, 100% { opacity: 0.06; transform: scale(1); } 50% { opacity: 0.12; transform: scale(1.06); } }
        @keyframes marqueeScroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes scaleIn {
          from { transform: scale(0.4) rotate(-10deg); opacity: 0; }
          to { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes lineExpand {
          from { width: 0; }
          to { width: 100%; }
        }

        .contact-input::placeholder { color: var(--am-ink-subtle); }
        .contact-select option { background: var(--am-card); color: var(--am-ink); }

        .info-card {
          border-radius: 20px;
          border: 1px solid rgba(15,23,42,0.08);
          background: var(--am-card);
          box-shadow: 0 1px 2px rgba(15,23,42,0.04), 0 8px 24px rgba(15,23,42,0.05);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .info-card:hover {
          border-color: rgba(56,189,248,0.35);
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -16px rgba(15,23,42,0.18), 0 0 0 1px rgba(14,107,168,0.08);
        }
        .info-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(56,189,248,0.5), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .info-card:hover::before { opacity: 1; }

        .form-card {
          border-radius: 24px;
          border: 1px solid rgba(15,23,42,0.08);
          background: var(--am-card);
          position: relative;
          overflow: hidden;
        }
        .form-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #087FD2, transparent);
        }

        .stat-num {
          font-family: 'Syne', sans-serif;
          font-weight: 900;
          font-size: 36px;
          background: linear-gradient(135deg, #0876BD, #087FD2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1;
        }

        .blink { animation: blink 1.2s step-end infinite; }

        .ct-hollow {
          display: block;
          font-weight: 700;
          letter-spacing: 0;
          line-height: 1;
        }
        .ct-hollow-ch {
          display: inline-block;
          color: rgba(14, 107, 168, 0.1);
          -webkit-text-fill-color: rgba(14, 107, 168, 0.1);
          -webkit-text-stroke: 1.5px rgba(14, 107, 168, 0.88);
          padding-right: 0.055em;
          paint-order: stroke fill;
        }
        html[data-theme="dark"] .ct-hollow-ch {
          color: rgba(56, 189, 248, 0.12);
          -webkit-text-fill-color: rgba(56, 189, 248, 0.12);
          -webkit-text-stroke-color: rgba(125, 211, 252, 0.9);
        }

        /* Responsive layout (was fixed two-column grids that broke on phones) */
        .ct-hero { position: relative; z-index: 10; max-width: none; margin: 0 auto; padding: 48px var(--am-gutter, clamp(18px, 4vw, 56px)) 36px; }
        .ct-bento { position: relative; z-index: 10; max-width: none; margin: 0 auto; padding: 0 var(--am-gutter, clamp(18px, 4vw, 56px)) 64px; display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 20px; align-items: start; }
        .ct-form-card { padding: 40px; grid-row: 1 / 3; }
        .ct-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .ct-stats { display: flex; gap: 48px; flex-wrap: wrap; margin-bottom: 24px; }
        .contact-input:focus-visible { outline: none; }
        .contact-email-card:focus-visible { outline: 2px solid #0876BD; outline-offset: 3px; border-radius: 20px; }
        @media (max-width: 960px) {
          .ct-bento { grid-template-columns: 1fr; padding: 0 var(--am-gutter, 18px) 48px; }
          .ct-form-card { grid-row: auto; }
          .ct-hero { padding: 32px var(--am-gutter, 18px) 28px; }
        }
        @media (max-width: 560px) {
          .ct-hero { padding: 24px var(--am-gutter, 18px) 20px; }
          .ct-bento { padding: 0 var(--am-gutter, 18px) 40px; gap: 16px; }
          .ct-form-card { padding: 24px 18px; }
          .ct-row2 { grid-template-columns: 1fr; }
          .ct-stats { gap: 28px; }
        }
      `}</style>

      {/* ── Background ── */}
      <div className="ct-wash" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        {/* Dot grid */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(14,107,168,0.15) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }} />
        {/* Orb 1 */}
        <div ref={orbOneRef} style={{
          position: "absolute",
          width: 700, height: 700,
          borderRadius: "50%",
          left: "13%",
          top: "-2.5%",
          background: "radial-gradient(circle, rgba(14,107,168,0.12) 0%, transparent 65%)",
          animation: "pulse 8s ease-in-out infinite",
          transition: "left 1s ease, top 1s ease",
        }} />
        {/* Orb 2 */}
        <div ref={orbTwoRef} style={{
          position: "absolute",
          width: 500, height: 500,
          borderRadius: "50%",
          right: "11.5%",
          bottom: "1%",
          background: "radial-gradient(circle, rgba(56,189,248,0.07) 0%, transparent 65%)",
          animation: "pulse 10s ease-in-out infinite 2s",
          transition: "right 1s ease, bottom 1s ease",
        }} />
        {/* Top accent line */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "2px",
          background: "linear-gradient(90deg, transparent, #0876BD 30%, #087FD2 70%, transparent)",
        }} />
        {/* Particles */}
        {particles.map((p, i) => <Particle key={i} style={p} />)}
      </div>

      {/* ── Hero ── */}
      <section className="ct-hero" data-rise>
        {/* Live badge */}
        {/* <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          padding: "8px 18px", borderRadius: 100,
          background: "rgba(14,107,168,0.12)",
          border: "1px solid rgba(14,107,168,0.35)",
          marginBottom: 36,
        }}>
          <span style={{
            width: 8, height: 8, borderRadius: "50%",
            background: "#087FD2",
            animation: "blink 1.4s ease-in-out infinite",
            display: "inline-block",
          }} />
          <span style={{
            fontSize: 11, letterSpacing: "0.22em", color: "#0876BD",
            textTransform: "uppercase", fontFamily: "'Space Mono', monospace",
          }}>
            We're available now
          </span>
        </div> */}

        {/* Heading */}
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 900, fontSize: "clamp(40px,7vw,88px)", lineHeight: 1, letterSpacing: "-0.02em", marginBottom: 24 }}>
          <span style={{ display: "block", color: "var(--am-ink)" }}>We turn</span>
          <HollowWord text="conversations" />
          <span style={{ display: "block", color: "var(--am-ink)" }}>
            into{" "}
            <span style={{
              background: "linear-gradient(135deg, #0876BD, #ff6347)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              {typed}
            </span>
            <span className="blink" aria-hidden="true" style={{ color: "#0876BD" }}>|</span>
          </span>
        </h1>

        <p style={{ fontSize: 18, color: "var(--am-ink-muted)", maxWidth: 480, lineHeight: 1.7, fontWeight: 400, marginBottom: 48 }}>
          Drop us a line. Whether it's a quick question or a major project — our team responds within 2 hours on business days.
        </p>

        {/* Stats Row */}
        <div className="ct-stats">
          {[
            { num: 2, suffix: "hr", label: "avg. response" },
            { num: 98, suffix: "%", label: "client satisfaction" },
            { num: 100, suffix: "+", label: "projects delivered" },
          ].map((s) => (
            <div key={s.label}>
              <p className="stat-num"><Counter to={s.num} suffix={s.suffix} /></p>
              <p style={{ fontSize: 10, color: "var(--am-ink-subtle)", letterSpacing: "0.22em", textTransform: "uppercase", marginTop: 6, fontFamily: "'Space Mono', monospace" }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Bento Grid ── */}
      <section className="ct-bento">

        {/* ── Form Card ── */}
        <div className="form-card ct-form-card" data-rise="left" style={{ boxShadow: "0 1px 2px rgba(15,23,42,0.04), 0 24px 60px -24px rgba(14,107,168,0.25)" }}>
          {/* Glow corner */}
          <div style={{
            position: "absolute", top: -60, right: -60,
            width: 200, height: 200, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(14,107,168,0.2) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", bottom: -60, left: -60,
            width: 160, height: 160, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(56,189,248,0.1) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />

          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 36 }}>
            <div style={{
              width: 48, height: 48, borderRadius: 14,
              background: "linear-gradient(135deg, #0876BD, #087FD2)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 22, boxShadow: "0 8px 24px rgba(14,107,168,0.4)",
            }}>✉</div>
            <div>
              <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: "var(--am-ink)" }}>
                Start a conversation
              </p>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "var(--am-ink-subtle)", marginTop: 2 }}>
                {"// fill the form below"}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: "linear-gradient(90deg, rgba(14,107,168,0.4), transparent)", marginBottom: 32 }} />

          {submitted ? (
            /* Success */
            <div style={{ textAlign: "center", padding: "48px 20px" }}>
              <div style={{
                width: 80, height: 80, borderRadius: "50%", margin: "0 auto 24px",
                background: "linear-gradient(135deg, #0876BD, #087FD2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 32, color: "#fff",
                animation: "scaleIn 0.4s cubic-bezier(0.23,1,0.32,1)",
                boxShadow: "0 0 48px rgba(14,107,168,0.5)",
              }}>✓</div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 900, fontSize: 24, color: "var(--am-ink)", marginBottom: 10 }}>
                You're in!
              </h3>
              <p style={{ color: "var(--am-ink-muted)", fontSize: 14, lineHeight: 1.7, maxWidth: 300, margin: "0 auto 28px" }}>
                {mailtoMode
                  ? "Your email app should have opened with your message ready. Just press send to complete it."
                  : "Message received. Expect a reply within 2 hours."}
              </p>
              <button onClick={reset} style={{
                padding: "10px 28px", borderRadius: 100,
                border: "1px solid rgba(56,189,248,0.3)",
                background: "rgba(14,107,168,0.12)",
                color: "#0876BD", fontSize: 11,
                letterSpacing: "0.18em", textTransform: "uppercase",
                cursor: "pointer", fontFamily: "'Space Mono', monospace",
                transition: "all 0.2s ease",
              }}>
                Send another →
              </button>
            </div>
          ) : (
            /* Form */
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div className="ct-row2">
                <div>
                  <label htmlFor="contact-name" style={labelStyle}>Full Name *</label>
                  <input
                    className="contact-input"
                    id="contact-name" autoComplete="name"
                    type="text" name="name" value={form.name}
                    onChange={handleChange}
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                    placeholder="Jane Smith" required
                    style={inputStyle("name")}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" style={labelStyle}>Email *</label>
                  <input
                    className="contact-input"
                    id="contact-email" autoComplete="email"
                    type="email" name="email" value={form.email}
                    onChange={handleChange}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    placeholder="jane@company.com" required
                    style={inputStyle("email")}
                  />
                </div>
              </div>
              <div className="ct-row2">
                <div>
                  <label htmlFor="contact-company" style={labelStyle}>Company</label>
                  <input
                    className="contact-input"
                    id="contact-company" autoComplete="organization"
                    type="text" name="company" value={form.company}
                    onChange={handleChange}
                    onFocus={() => setFocused("company")}
                    onBlur={() => setFocused(null)}
                    placeholder="Acme Corp"
                    style={inputStyle("company")}
                  />
                </div>
                <div>
                  <label htmlFor="contact-source" style={labelStyle}>How'd you find us?</label>
                  <select
                    className="contact-input contact-select"
                    id="contact-source"
                    name="source" value={form.source}
                    onChange={handleChange}
                    onFocus={() => setFocused("source")}
                    onBlur={() => setFocused(null)}
                    style={{ ...inputStyle("source"), appearance: "none", cursor: "pointer" }}
                  >
                    <option value="">Select…</option>
                    <option value="search">Search Engine</option>
                    <option value="social">Social Media</option>
                    <option value="referral">Referral</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="contact-message" style={labelStyle}>Your Message *</label>
                <textarea
                  className="contact-input"
                  id="contact-message"
                  name="message" value={form.message}
                  onChange={handleChange}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  rows={5} required
                  placeholder="Tell us about your project, goals, timeline…"
                  style={{ ...inputStyle("message"), resize: "vertical", minHeight: 132 }}
                />
              </div>
              {error && (
                <p role="alert" style={{ color: "#dc2626", fontSize: 13, textAlign: "center" }}>{error}</p>
              )}
              <GlowButton loading={loading} />
              <p style={{
                textAlign: "center", fontSize: 10, letterSpacing: "0.15em",
                color: "var(--am-ink-subtle)", fontFamily: "'Space Mono', monospace",
              }}>
                🔒 ENCRYPTED · PRIVATE · NEVER SHARED
              </p>
            </form>
          )}
        </div>

        {/* ── Email Card ── */}
        <a href={`mailto:${SITE.email}`} className="contact-email-card" data-rise="right" data-rise-delay="1" style={{ textDecoration: "none", display: "block" }}>
          <div style={{
            borderRadius: 20, padding: "32px 28px",
            background: "linear-gradient(135deg, #0876BD 0%, #083557 100%)",
            border: "1px solid rgba(56,189,248,0.25)",
            position: "relative", overflow: "hidden", cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: "0 8px 32px rgba(14,107,168,0.3)",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 48px rgba(14,107,168,0.45)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(14,107,168,0.3)"; }}
          >
            {/* Big emoji bg */}
            <div style={{
              position: "absolute", right: -16, bottom: -16,
              fontSize: 120, opacity: 0.08, color: "#fff", lineHeight: 1,
              userSelect: "none",
            }}>✉</div>
            {/* Top ring */}
            <div style={{
              position: "absolute", top: -50, right: -50,
              width: 160, height: 160, borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.08)",
            }} />
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.2em", color: "rgba(255,255,255,0.7)", textTransform: "uppercase", marginBottom: 8 }}>
              {"// electronic mail"}
            </p>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 900, fontSize: 24, color: "#fff", marginBottom: 8 }}>
              Email Us
            </h3>
            <p style={{ fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.85)", marginBottom: 4 }}>
              {SITE.email}
            </p>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.7)" }}>
              Reply within 2 hours
            </p>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              marginTop: 20, padding: "10px 20px", borderRadius: 100,
              background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.18)",
              fontSize: 11, color: "#fff", fontWeight: 700,
              fontFamily: "'Space Mono', monospace",
            }}>
              Write to us →
            </div>
          </div>
        </a>

        {/* ── Bottom 2-col ── */}
        <div data-rise data-rise-delay="2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {/* Phone */}
          <a href={`tel:${SITE.phoneHref}`} style={{ textDecoration: "none" }}>
            <div className="info-card" style={{ padding: "24px 20px" }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: "linear-gradient(135deg, rgba(14,107,168,0.25), rgba(14,107,168,0.1))",
                border: "1px solid rgba(56,189,248,0.25)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 20, marginBottom: 14,
              }}>☏</div>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.18em", color: "var(--am-ink-subtle)", textTransform: "uppercase", marginBottom: 6 }}>
                Call Us
              </p>
              <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 13, color: "var(--am-ink)", lineHeight: 1.3 }}>
                {SITE.phone}
              </p>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: "var(--am-ink-subtle)", marginTop: 4 }}>
                9am – 6pm IST
              </p>
            </div>
          </a>

          {/* Location */}
          <div className="info-card" style={{ padding: "24px 20px" }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: "linear-gradient(135deg, rgba(14,107,168,0.25), rgba(14,107,168,0.1))",
              border: "1px solid rgba(56,189,248,0.25)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, marginBottom: 14,
            }}>⌖</div>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.18em", color: "var(--am-ink-subtle)", textTransform: "uppercase", marginBottom: 6 }}>
              Headquarters
            </p>
            <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 13, color: "var(--am-ink)" }}>
              Gurugram
            </p>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: "var(--am-ink-subtle)", marginTop: 4 }}>
              Haryana, India
            </p>
          </div>

          {/* Response Time */}
          <div className="info-card" style={{ padding: "22px 20px", gridColumn: "1 / 3", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <div>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.18em", color: "var(--am-ink-subtle)", textTransform: "uppercase", marginBottom: 8 }}>
                Avg. response time
              </p>
              <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 900, fontSize: 36, background: "linear-gradient(135deg, #0876BD, #087FD2)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", lineHeight: 1 }}>
                {"< 2hrs"}
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-end" }}>
              {["Mon","Tue","Wed","Thu","Fri"].map((d, i) => (
                <div key={d} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: "var(--am-ink-subtle)", width: 28 }}>{d}</span>
                  <div style={{
                    height: 6, borderRadius: 3,
                    background: "linear-gradient(90deg, #0876BD, #087FD2)",
                    width: [80,90,72,95,68][i] * 0.9,
                    opacity: 0.7,
                  }} />
                </div>
              ))}
            </div>
          </div>

          {/* Privacy */}
          <div style={{
            gridColumn: "1 / 3", borderRadius: 16, padding: "16px 18px",
            border: "1px dashed rgba(14,107,168,0.35)",
            background: "rgba(14,107,168,0.06)",
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10, flexShrink: 0,
              background: "rgba(14,107,168,0.15)", border: "1px solid rgba(14,107,168,0.3)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
            }}>🔒</div>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "var(--am-ink-muted)", lineHeight: 1.6 }}>
              <span style={{ color: "#0876BD", fontWeight: 700 }}>Privacy first. </span>
              Your data is only used to reply to your enquiry. Zero spam. Zero sharing.
            </p>
          </div>
        </div>
      </section>

      {/* ── Marquee ── */}
      <div aria-hidden="true" style={{
        position: "relative", zIndex: 10, overflow: "hidden",
        borderTop: "1px solid rgba(14,107,168,0.15)",
        borderBottom: "1px solid rgba(14,107,168,0.15)",
        padding: "14px 0",
        background: "rgba(14,107,168,0.04)",
      }}>
        <div style={{ display: "flex", gap: 48, whiteSpace: "nowrap", animation: "marqueeScroll 22s linear infinite" }}>
          {Array(8).fill(null).map((_, i) => (
            <span key={i} style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 900, fontSize: 12,
              letterSpacing: "0.2em", textTransform: "uppercase",
              color: "rgba(14,107,168,0.25)",
            }}>
              AI MANTRA HRMS · CONTACT US · LET'S TALK · GET IN TOUCH ·
            </span>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 120,
        background: "linear-gradient(to top, rgba(247,248,251,0.35), transparent)",
        pointerEvents: "none", zIndex: 5,
      }} />
    </main>
  );
}