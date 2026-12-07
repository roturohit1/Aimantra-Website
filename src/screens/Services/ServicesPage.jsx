import { ButtonLink, Eyebrow, TextLink, usePageMeta } from "../../ui/kit";
import Reveal from "../../ui/Reveal";
import { BrowserFrame, PhoneFrame, pub } from "../../ui/Media";
import { PRINCIPLES, SERVICES } from "../../data/company";
import { byId } from "../../data/work";
import { Link } from "../../navigation";
import Capabilities from "../Home/Capabilities";
import Process from "../Home/Process";
import "../Home/home.css";
import "./services.css";

const DESCRIPTION =
  "Website development, web applications, mobile apps and custom software from AiMantra, Gurugram. Each service is shown through a product we built and run in production.";

function Hero() {
  return (
    <section className="sv-hero tone-night grain" data-tone="dark" aria-labelledby="sv-title">
      <div className="wrap sv-hero__inner">
        <Reveal>
          <Eyebrow>Services</Eyebrow>
        </Reveal>
        <div className="sv-hero__head">
          <Reveal delay={1}>
            <h1 id="sv-title" className="t-h1">
              Websites, apps and software, <span className="t-soft">built around how you work.</span>
            </h1>
          </Reveal>
          <Reveal delay={2} className="sv-hero__lead">
            <p className="t-lead">
              Four services, one method. Every one of them is something we already run in production, so you can open
              the live product before you talk to us.
            </p>
            <div className="sv-hero__cta">
              <ButtonLink to="/contact">Get a free proposal</ButtonLink>
            </div>
          </Reveal>
        </div>
        <nav className="sv-tabs" aria-label="Services on this page">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i} className="sv-tabs__item">
              <a href={`#${s.id}`} className="sv-tab">
                <span className="sv-tab__media" aria-hidden="true">
                  <img src={pub(s.image)} alt="" loading={i < 2 ? "eager" : "lazy"} decoding="async" className={s.phone ? "is-phone" : ""} />
                </span>
                <span className="sv-tab__num">{s.num}</span>
                <span className="sv-tab__title">{s.title}</span>
              </a>
            </Reveal>
          ))}
        </nav>
      </div>
    </section>
  );
}

function ChapterVisual({ service }) {
  const p = byId[service.proof];
  if (service.id === "sv-mobile") {
    return (
      <div className="sv-phones">
        <Reveal mask className="sv-phones__a">
          <PhoneFrame src={byId.ayurmuni.mobile} alt={byId.ayurmuni.mobileAlt} />
        </Reveal>
        <Reveal mask delay={1} className="sv-phones__b">
          <PhoneFrame src={byId.consultai.mobile} alt={byId.consultai.mobileAlt} />
        </Reveal>
        <Reveal mask delay={2} className="sv-phones__c">
          <PhoneFrame src={byId.bd.mobile} alt={byId.bd.mobileAlt} />
        </Reveal>
      </div>
    );
  }
  if (service.id === "sv-software") {
    return (
      <div className="sv-stack">
        <Reveal mask className="sv-stack__a zoom">
          <BrowserFrame url={byId.bd.host} src={byId.bd.desktop} alt={byId.bd.alt} light />
        </Reveal>
        <Reveal mask delay={2} className="sv-stack__b zoom">
          <BrowserFrame url={byId.hrms.host} src={byId.hrms.desktop} alt={byId.hrms.alt} light />
        </Reveal>
      </div>
    );
  }
  return (
    <Reveal mask className="zoom">
      <BrowserFrame url={p.host} video={p.reel} poster={p.poster} src={p.desktop} alt={p.alt} light rate={p.reelRate} ratio={p.reelRatio} />
    </Reveal>
  );
}

function Chapter({ service, flip, tone }) {
  const p = byId[service.proof];
  return (
    <section
      id={service.id}
      className={`section sv-ch${flip ? " sv-ch--flip" : ""} ${tone || ""}`.trim()}
      data-tone={tone && (tone.includes("night") || tone.includes("blue")) ? "dark" : undefined}
      aria-labelledby={`${service.id}-title`}
    >
      <div className="wrap sv-ch__grid">
        <div className="sv-ch__text">
          <Reveal>
            <p className="sv-ch__num" aria-hidden="true">
              {service.num}
            </p>
          </Reveal>
          <Reveal delay={1}>
            <Eyebrow>{service.title}</Eyebrow>
            <h2 id={`${service.id}-title`} className="t-h2 sv-ch__title">
              {service.line}
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="sv-ch__body">{service.text}</p>
          </Reveal>
          <Reveal delay={3}>
            <ul className="sv-ch__points">
              {service.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={4} className="sv-ch__proof">
            <span className="sv-ch__proof-label">Seen in</span>
            {p.caseStudy ? (
              <Link to={p.caseStudy} className="tlink">
                {p.name}
              </Link>
            ) : (
              <Link to={`/projects#${p.id}`} className="tlink">
                {p.name}
              </Link>
            )}
            {service.id === "sv-software" && (
              <>
                <span className="t-dim">and</span>
                <Link to="/projects/hrms" className="tlink">
                  CIPL HRMS
                </Link>
              </>
            )}
          </Reveal>
        </div>
        <div className="sv-ch__visual">
          <ChapterVisual service={service} />
        </div>
      </div>
    </section>
  );
}

function Principles() {
  return (
    <section className="section sv-why tone-paper2" aria-labelledby="sv-why-title">
      <div className="wrap">
        <header className="shead">
          <Reveal className="shead__label">
            <Eyebrow index="07">Why teams choose us</Eyebrow>
          </Reveal>
          <Reveal delay={1} className="shead__title">
            <h2 id="sv-why-title" className="t-h2">
              How we think about the work.
            </h2>
          </Reveal>
          <Reveal delay={2} className="shead__aside">
            <TextLink to="/about">About AiMantra</TextLink>
          </Reveal>
        </header>
        <ol className="sv-why__grid">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p.num} delay={i} className="sv-why__item card-fx">
              <span className="sv-why__num">{p.num}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  usePageMeta("Services", DESCRIPTION);
  const tones = ["", "tone-paper2", "tone-blue grain", ""];
  return (
    <main id="main" className="services">
      <Hero />
      {SERVICES.map((s, i) => (
        <Chapter key={s.id} service={s} flip={i % 2 === 1} tone={tones[i]} />
      ))}
      <Capabilities index="05" tone="tone-paper2" />
      <Process index="06" title="Five stages. You can see each one." />
      <Principles />
    </main>
  );
}
