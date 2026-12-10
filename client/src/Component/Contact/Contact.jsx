"use client";
import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { sendLead } from "../../axios";
import { useCmsSite } from "../../data/cms";
import { Eyebrow, usePageMeta } from "../../ui/kit";
import Reveal from "../../ui/Reveal";
import "./contact.css";

const NEXT = [
  { title: "We reply", text: "A real person reads your message and replies, within 2 hours on business days." },
  { title: "We talk it through", text: "A short call about the work as it happens today, who it's for and what done looks like." },
  { title: "You get a proposal", text: "A rough shape of the solution, the steps to get there and an honest estimate. Free, no obligation." },
];

export default function Contact() {
  usePageMeta(
    "Contact",
    "Talk to AiMantra about a website, web application, mobile app or custom software. Gurugram, India."
  );
  const SITE = useCmsSite();
  const [form, setForm] = useState({ name: "", email: "", company: "", source: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mailtoMode, setMailtoMode] = useState(false);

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

  return (
    <main id="main" className="contact">
      <section className="ct-hero page-top" aria-labelledby="ct-title">
        <div className="wrap ct-grid">
          <div className="ct-intro">
            <Reveal>
              <Eyebrow>Contact</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h1 id="ct-title" className="t-h1">
                Let's build something <span className="t-soft">that works the way you do.</span>
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="t-lead ct-lead">
                Drop us a line. Whether it's a quick question or a major project, our team responds within 2 hours on
                business days.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <ul className="ct-ways">
                <li>
                  <Mail size={18} aria-hidden="true" />
                  <span className="ct-ways__label">Email</span>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </li>
                <li>
                  <Phone size={18} aria-hidden="true" />
                  <span className="ct-ways__label">Phone</span>
                  <a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>
                </li>
                <li>
                  <MapPin size={18} aria-hidden="true" />
                  <span className="ct-ways__label">Studio</span>
                  <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
                    {SITE.address}
                  </a>
                </li>
                <li>
                  <Clock size={18} aria-hidden="true" />
                  <span className="ct-ways__label">Hours</span>
                  <span>9am – 6pm IST</span>
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal delay={2} className="ct-card-wrap">
            <div className="ct-card">
              {submitted ? (
                <div className="ct-done" role="status">
                  <span className="ct-done__mark" aria-hidden="true">
                    ✓
                  </span>
                  <h2 className="t-h3">Thank you.</h2>
                  <p>
                    {mailtoMode
                      ? "Your email app should have opened with your message ready. Just press send to complete it."
                      : "Message received. Expect a reply within 2 hours."}
                  </p>
                  <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>
                    Send another →
                  </button>
                </div>
              ) : (
                <>
                  <div className="ct-card__head">
                    <h2 className="t-h3">Start a conversation</h2>
                    <p>Tell us a little about the project. Fields marked * are required.</p>
                  </div>
                  <form onSubmit={handleSubmit} className="ct-form">
                    <div className="ct-row2">
                      <label className="field" htmlFor="contact-name">
                        <span className="field__label">Full name *</span>
                        <input className="input" id="contact-name" autoComplete="name" type="text" name="name" value={form.name} onChange={handleChange} placeholder="Jane Smith" required />
                      </label>
                      <label className="field" htmlFor="contact-email">
                        <span className="field__label">Email *</span>
                        <input className="input" id="contact-email" autoComplete="email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="jane@company.com" required />
                      </label>
                    </div>
                    <div className="ct-row2">
                      <label className="field" htmlFor="contact-company">
                        <span className="field__label">Company</span>
                        <input className="input" id="contact-company" autoComplete="organization" type="text" name="company" value={form.company} onChange={handleChange} placeholder="Acme Corp" />
                      </label>
                      <label className="field" htmlFor="contact-source">
                        <span className="field__label">How'd you find us?</span>
                        <select className="input" id="contact-source" name="source" value={form.source} onChange={handleChange}>
                          <option value="">Select…</option>
                          <option value="search">Search Engine</option>
                          <option value="social">Social Media</option>
                          <option value="referral">Referral</option>
                          <option value="other">Other</option>
                        </select>
                      </label>
                    </div>
                    <label className="field" htmlFor="contact-message">
                      <span className="field__label">Your message *</span>
                      <textarea className="input" id="contact-message" name="message" value={form.message} onChange={handleChange} rows={5} required placeholder="Tell us about your project, goals, timeline…" />
                    </label>
                    {error && (
                      <p className="form-error" role="alert">
                        {error}
                      </p>
                    )}
                    <button type="submit" className="btn btn--brand btn--block ct-submit" disabled={loading}>
                      {loading ? (
                        <>
                          <span className="spinner" aria-hidden="true" /> Sending…
                        </>
                      ) : (
                        "Send Message ↗"
                      )}
                    </button>
                    <p className="ct-privacy">Your details are only used to reply to your enquiry. No spam, no sharing.</p>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section ct-next tone-night grain" data-tone="dark" aria-labelledby="ct-next-title">
        <div className="wrap">
          <header className="shead">
            <Reveal className="shead__label">
              <Eyebrow index="01">What happens next</Eyebrow>
            </Reveal>
            <Reveal delay={1} className="shead__title">
              <h2 id="ct-next-title" className="t-h2">
                From first message to a clear plan.
              </h2>
            </Reveal>
          </header>
          <ol className="ct-steps">
            {NEXT.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i} className="ct-step">
                <span className="ct-step__n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
