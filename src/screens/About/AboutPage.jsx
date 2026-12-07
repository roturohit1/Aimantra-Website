import { useEffect, useRef, useState } from "react";
import { Eyebrow, TextLink, Arrow, usePageMeta } from "../../ui/kit";
import Reveal from "../../ui/Reveal";
import { BrowserFrame, PhoneFrame, pub } from "../../ui/Media";
import { PRINCIPLES, SERVICES, STRENGTHS } from "../../data/company";
import { PROJECTS } from "../../data/work";
import { Link } from "../../navigation";
import Process from "../Home/Process";
import Leadership from "../Home/Leadership";
import "../Home/home.css";
import "./about.css";

const DESCRIPTION =
  "AiMantra is a software development company in Gurugram building websites, web applications, mobile apps and custom software, including AyurMuni, Consult AI and enterprise HRMS portals.";

function Hero() {
  return (
    <section className="ab-hero page-top" aria-labelledby="ab-title">
      <div className="ab-hero__atmosphere" aria-hidden="true" />
      <div className="wrap">
        <div className="ab-hero__head">
          <Reveal className="ab-hero__kicker">
            <Eyebrow>About AiMantra</Eyebrow>
          </Reveal>
          <Reveal delay={1} className="ab-hero__title">
            <h1 id="ab-title" className="t-h1 ab-hero__h">
              We start with the work <span className="t-soft">already in motion.</span>
            </h1>
          </Reveal>
          <Reveal delay={2} className="ab-hero__lead">
            <p className="ab-hero__copy">
              AiMantra is a software development company in Gurugram. We build websites, web applications, mobile apps
              and custom software — but what we really deliver is clarity: the moment a team stops chasing information
              and starts working with it.
            </p>
          </Reveal>
        </div>

        <div className="ab-mosaic">
          <div className="ab-mosaic__a">
            <Reveal mask className="zoom">
              <BrowserFrame url="ayurmuni.com" src="/work/ayurmuni-desktop.webp" alt="AyurMuni home page" eager light />
            </Reveal>
            <Reveal mask delay={3} className="ab-mosaic__c">
              <PhoneFrame src="/work/ayurmuni-mobile.webp" alt="AyurMuni on a phone" />
            </Reveal>
          </div>
          <Reveal mask delay={2} className="ab-mosaic__b zoom">
            <BrowserFrame url="civilmantra.consult-ai.in" src="/work/consultai-desktop.webp" alt="Consult AI landing page" light />
          </Reveal>
          <Reveal delay={4} className="ab-mosaic__note">
            <p>
              <span className="chip chip--live">Live</span>
            </p>
            <p>Real screens from products we designed and built, captured from the live sites.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="section ab-story" aria-labelledby="ab-story-title">
      <div className="wrap ab-story__grid">
        <div className="ab-story__side">
          <Reveal>
            <Eyebrow index="01">Our story</Eyebrow>
          </Reveal>
        </div>
        <div className="ab-story__main">
          <Reveal>
            <h2 id="ab-story-title" className="ab-story__statement">
              Every business runs on habits: the register at the front desk, the spreadsheet only one person
              understands, the group chat that holds the real status. We start there, not with a feature list.
            </h2>
          </Reveal>
          <div className="ab-story__cols">
            <Reveal as="p" delay={1}>
              That's why our projects look so different from one another. An Ayurveda platform where people consult
              doctors and follow diet and yoga plans. A tender-intelligence workspace for infrastructure contractors.
              HR, business-development and reporting portals that teams sign into every morning.
            </Reveal>
            <Reveal as="p" delay={2}>
              Different industries, one method: understand the work, then build software that fits it. We would
              rather show you a product that's live than a number on a slide, so everything we describe on this
              site links to the real thing.
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Principles() {
  return (
    <section className="section ab-princ tone-night grain" data-tone="dark" aria-labelledby="ab-princ-title">
      <div className="wrap">
        <header className="shead">
          <Reveal className="shead__label">
            <Eyebrow index="02">What we believe</Eyebrow>
          </Reveal>
          <Reveal delay={1} className="shead__title">
            <h2 id="ab-princ-title" className="t-h2">
              Four beliefs behind every line of code.
            </h2>
          </Reveal>
        </header>
        <ol className="ab-princ__grid">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p.num} delay={i % 2} className="ab-princ__item">
              <span className="ab-princ__num">{p.num}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function WhatWeDo() {
  return (
    <section className="section ab-do" aria-labelledby="ab-do-title">
      <div className="wrap">
        <header className="shead">
          <Reveal className="shead__label">
            <Eyebrow index="03">What we do</Eyebrow>
          </Reveal>
          <Reveal delay={1} className="shead__title">
            <h2 id="ab-do-title" className="t-h2">
              Four services, one method.
            </h2>
          </Reveal>
          <Reveal delay={2} className="shead__aside">
            <TextLink to="/services">All services</TextLink>
          </Reveal>
        </header>
        <ul className="ab-do__list">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.id} delay={i}>
              <Link to={`/services#${s.id}`} className="ab-do__row row-fx">
                <span className="ab-do__num">{s.num}</span>
                <span className="ab-do__title">{s.title}</span>
                <span className="ab-do__line">{s.line}</span>
                <span className="ab-do__go" aria-hidden="true">
                  <Arrow />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Project index; hovering a row shows its real screen beside the list (desktop). */
function WorkIndex() {
  const [active, setActive] = useState(0);
  const preview = useRef(null);
  const list = useRef(null);

  useEffect(() => {
    const el = list.current;
    const pv = preview.current;
    if (!el || !pv || !window.matchMedia?.("(hover: hover) and (pointer: fine)").matches) return undefined;
    let frame = 0;
    let y = 0;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      y = Math.min(Math.max(e.clientY - r.top, 0), r.height);
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          pv.style.setProperty("--y", `${y}px`);
        });
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="section ab-index tone-paper2" aria-labelledby="ab-index-title">
      <div className="wrap">
        <header className="shead">
          <Reveal className="shead__label">
            <Eyebrow index="04">Proof, not promises</Eyebrow>
          </Reveal>
          <Reveal delay={1} className="shead__title">
            <h2 id="ab-index-title" className="t-h2">
              Five products we built, all live today.
            </h2>
          </Reveal>
        </header>
        <div className="ab-index__wrap" ref={list}>
          <ul className="ab-index__list">
            {PROJECTS.map((p, i) => (
              <li key={p.id}>
                <Link
                  to={p.caseStudy || `/projects#${p.id}`}
                  className={`ab-index__row row-fx${i === active ? " is-on" : ""}`}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="ab-index__n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ab-index__name">{p.name}</span>
                  <span className="ab-index__sector">{p.sector}</span>
                  <span className="ab-index__host">{p.host}</span>
                  <img className="ab-index__thumb" src={pub(p.desktop)} alt="" loading="lazy" decoding="async" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="ab-index__preview" ref={preview} aria-hidden="true">
            {PROJECTS.map((p, i) => (
              <img key={p.id} src={pub(p.desktop)} alt="" className={i === active ? "is-on" : ""} loading="lazy" decoding="async" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Strengths() {
  return (
    <section className="section ab-why" aria-labelledby="ab-why-title">
      <div className="wrap">
        <header className="shead">
          <Reveal className="shead__label">
            <Eyebrow index="06">Why AiMantra</Eyebrow>
          </Reveal>
          <Reveal delay={1} className="shead__title">
            <h2 id="ab-why-title" className="t-h2">
              What you can count on.
            </h2>
          </Reveal>
        </header>
        <ul className="ab-why__grid">
          {STRENGTHS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i} className="ab-why__item">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <p className="ab-why__proof">
                <span>In practice</span>
                {s.proof}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function AboutPage() {
  usePageMeta("About", DESCRIPTION);
  return (
    <main id="main" className="about">
      <Hero />
      <Story />
      <Principles />
      <WhatWeDo />
      <WorkIndex />
      <Process index="05" title="How a project moves from conversation to launch." />
      <Strengths />
      <Leadership index="07" link={false} />
    </main>
  );
}

