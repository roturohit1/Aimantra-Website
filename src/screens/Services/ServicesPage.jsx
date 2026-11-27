"use client";

import { useEffect } from "react";
import { Link } from "../../navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE } from "../../config";
import { CAPABILITIES, PROCESS, REASONS, SERVICES } from "./servicesData";
import "./services.css";

const TITLE = "Services | Website, App & Custom Software Development | AiMantra";
const DESCRIPTION =
  "AiMantra designs and builds websites, web applications, mobile apps and custom software from Gurugram.";

const EASE = [0.16, 1, 0.3, 1];

function usePageMeta() {
  useEffect(() => {
    const prev = document.title;
    document.title = TITLE;
    const meta = document.head.querySelector('meta[name="description"]');
    const previous = meta?.getAttribute("content");
    if (meta) meta.setAttribute("content", DESCRIPTION);
    return () => {
      document.title = prev;
      if (meta && previous) meta.setAttribute("content", previous);
    };
  }, []);
}

function Reveal({ className, children, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function Frame({ service }) {
  const external = Boolean(service.href);
  const frameProps = external
    ? { href: service.href, target: "_blank", rel: "noopener noreferrer" }
    : { to: service.to };
  const FrameLink = external ? "a" : Link;

  if (service.phone) {
    return (
      <div className="sv-stage">
        <div className="sv-phone">
          <span className="sv-phone-island" aria-hidden="true" />
          <figure>
            <img src={service.image} alt={service.alt} width={900} height={1600} />
          </figure>
          <span className="sv-phone-bar" aria-hidden="true" />
        </div>
        <p className="sv-caption">
          <strong>{service.caption}</strong>
          <span>{service.url}</span>
        </p>
      </div>
    );
  }

  return (
    <div className="sv-stage">
      <FrameLink className="sv-browser" {...frameProps}>
        <div className="sv-browser-bar" aria-hidden="true">
          <b />
          <b />
          <b />
          <span>{service.url}</span>
        </div>
        <figure>
          <img src={service.image} alt={service.alt} width={1600} height={1000} />
        </figure>
      </FrameLink>
      {service.aside && (
        <figure className="sv-aside">
          <img src={service.aside.image} alt={service.aside.alt} width={1200} height={750} />
        </figure>
      )}
      <p className="sv-caption">
        <strong>{service.caption}</strong>
        <span>{service.url}</span>
      </p>
    </div>
  );
}

function Chapter({ service, flip, muted }) {
  const reduce = useReducedMotion();
  const link = service.href ? (
    <a className="sv-chapter-link" href={service.href} target="_blank" rel="noopener noreferrer">
      View {service.caption}
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  ) : (
    <Link className="sv-chapter-link" to={service.to}>
      View {service.caption}
      <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );

  return (
    <section id={service.id} className={`sv-chapter${flip ? " is-flip" : ""}${muted ? " is-muted" : ""}`} aria-labelledby={`${service.id}-title`}>
      <div className="sv-wrap sv-chapter-grid">
        <Reveal className="sv-copy">
          <p className="sv-kicker">
            <span>{service.num}</span>
            {service.kicker}
          </p>
          <h2 id={`${service.id}-title`}>{service.title}</h2>
          <p className="sv-lead">{service.text}</p>
          <ul className="sv-points">
            {service.points.map((point) => (
              <li key={point}>
                <i aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          {link}
        </Reveal>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ duration: 0.9, delay: 0.08, ease: EASE }}
        >
          <Frame service={service} />
        </motion.div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  usePageMeta();

  return (
    <main className="sv" id="main">
      <section className="sv-hero" aria-labelledby="sv-hero-title">
        <div className="sv-wrap sv-hero-grid">
          <div>
            <p className="sv-kicker">
              <span>01</span>
              Services
            </p>
            <h1 id="sv-hero-title">
              Software, shaped around <span className="sv-gradient">how you work.</span>
            </h1>
            <p className="sv-hero-lead">
              Websites, web applications, mobile apps and custom systems. Designed in Gurugram and built to be used, not just launched.
            </p>
            <div className="sv-actions">
              <Link className="sv-btn" to="/contact">
                Start a project
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a className="sv-text-link" href="#sv-web">
                Explore the services
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <nav className="sv-index" aria-label="Services on this page">
            {SERVICES.map((service) => (
              <a key={service.id} href={`#${service.id}`}>
                <small>{service.num}</small>
                <strong>{service.kicker}</strong>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      </section>

      {SERVICES.map((service, index) => (
        <Chapter key={service.id} service={service} flip={index % 2 === 1} muted={index % 2 === 1} />
      ))}

      <section className="sv-band" id="sv-capabilities" aria-labelledby="sv-cap-title">
        <div className="sv-wrap">
          <Reveal className="sv-band-head">
            <p className="sv-kicker">
              <span>05</span>
              Our technical capabilities
            </p>
            <h2 id="sv-cap-title">
              A stack chosen for the <span className="sv-gradient">problem.</span>
            </h2>
            <p>The tools change with the work. These are the ones we reach for when they fit.</p>
          </Reveal>
          <div className="sv-caps">
            {CAPABILITIES.map((item, index) => (
              <Reveal key={item.name} className="sv-cap" delay={index * 0.04}>
                <strong>{item.name}</strong>
                <p>{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sv-process" id="sv-process" aria-labelledby="sv-process-title">
        <div className="sv-wrap">
          <Reveal className="sv-section-head">
            <p className="sv-kicker">
              <span>06</span>
              Our development process
            </p>
            <h2 id="sv-process-title">Five stages. You can see each one.</h2>
            <p>Nothing disappears into a black box. Every stage has something you can review.</p>
          </Reveal>
          <div className="sv-steps">
            {PROCESS.map((step, index) => (
              <Reveal key={step.num} className="sv-step" delay={index * 0.04}>
                <b>{step.num}</b>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sv-why" id="sv-why" aria-labelledby="sv-why-title">
        <div className="sv-wrap">
          <Reveal className="sv-section-head">
            <p className="sv-kicker">
              <span>07</span>
              Why choose AiMantra
            </p>
            <h2 id="sv-why-title">
              A practice, not a <span className="sv-gradient">template.</span>
            </h2>
          </Reveal>
          <div className="sv-reasons">
            {REASONS.map((reason, index) => (
              <Reveal key={reason.num} className="sv-reason" delay={index * 0.05}>
                <span>{reason.num}</span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sv-close" aria-labelledby="sv-close-title">
        <div className="sv-wrap">
          <div className="sv-close-panel">
            <p className="sv-kicker">
              <span>08</span>
              Start a conversation
            </p>
            <h2 id="sv-close-title">
              Tell us the problem. <span className="sv-gradient">We'll scope the build.</span>
            </h2>
            <p className="sv-close-lead">
              Share how the work happens today. We'll come back with a clear plan and a free proposal.
            </p>
            <div className="sv-actions">
              <Link className="sv-btn" to="/contact">
                Get a free proposal
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link className="sv-text-link" to="/projects" style={{ color: "#fff" }}>
                See the projects
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <p className="sv-close-meta">
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>
              <span>{SITE.address}</span>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
