import { Eyebrow, TextLink } from "../../ui/kit";
import Reveal from "../../ui/Reveal";
import { BrowserFrame, PhoneFrame } from "../../ui/Media";
import { byId } from "../../data/work";

function Spread({ p, index, reverse = false }) {
  return (
    <article className={`spread${reverse ? " spread--rev" : ""}`} aria-labelledby={`spread-${p.id}`}>
      <Reveal mask className="spread__media zoom">
        <BrowserFrame url={p.host} video={p.reel} poster={p.poster} alt={`${p.name}, recorded from the live site`} />
        {p.mobile && (
          <div className="spread__phone parallax-self" data-parallax="0.05">
            <PhoneFrame src={p.mobile} alt={p.mobileAlt} />
          </div>
        )}
      </Reveal>
      <div className="spread__body">
        <Reveal>
          <p className="spread__meta">
            <span>{String(index).padStart(2, "0")}</span>
            {p.sector}
          </p>
        </Reveal>
        <Reveal delay={1}>
          <h3 id={`spread-${p.id}`} className="spread__title">
            {p.name}
          </h3>
        </Reveal>
        <Reveal delay={2}>
          <p className="spread__text">{p.summary}</p>
        </Reveal>
        <Reveal delay={3}>
          <ul className="ticks">
            {p.built.slice(0, 5).map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={4} className="spread__links">
          <TextLink href={p.url}>Visit {p.host}</TextLink>
          {p.note && <span className="spread__note">{p.note}</span>}
        </Reveal>
      </div>
    </article>
  );
}

function Portal({ p, i }) {
  return (
    <Reveal as="article" delay={i} className="portal zoom" aria-labelledby={`portal-${p.id}`}>
      <BrowserFrame url={p.host} src={p.desktop} alt={p.alt} light position={p.cropped ? "center" : "top center"} />
      <div className="portal__body">
        <p className="portal__kind">{p.sector}</p>
        <h3 id={`portal-${p.id}`}>{p.name}</h3>
        <p className="portal__text">{p.summary}</p>
        <div className="portal__links">
          {p.caseStudy && <TextLink to={p.caseStudy}>Case study</TextLink>}
          <TextLink href={p.url} muted>
            Portal
          </TextLink>
        </div>
      </div>
    </Reveal>
  );
}

export default function Work() {
  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="wrap">
        <header className="shead">
          <Reveal className="shead__label">
            <Eyebrow index="02">Selected work</Eyebrow>
          </Reveal>
          <Reveal delay={1} className="shead__title">
            <h2 id="work-title" className="t-h2">
              Real products, in use today.
            </h2>
          </Reveal>
          <Reveal delay={2} className="shead__aside">
            <p>
              Five platforms we designed and built are live right now. Everything on this page is the actual product,
              recorded from the live sites, not mock-ups.
            </p>
          </Reveal>
        </header>

        <Spread p={byId.ayurmuni} index={1} />
        <Spread p={byId.consultai} index={2} reverse />

        <div className="portals">
          <Reveal className="portals__head">
            <p className="spread__meta">
              <span>03–05</span>Enterprise portals
            </p>
            <h3 className="t-h3">Some of our most important work sits behind a sign-in.</h3>
          </Reveal>
          <div className="portals__grid">
            {[byId.hrms, byId.bd, byId.dpr].map((p, i) => (
              <Portal key={p.id} p={p} i={i} />
            ))}
          </div>
        </div>

        <Reveal className="work__more">
          <TextLink to="/projects">Explore every project</TextLink>
        </Reveal>
      </div>
    </section>
  );
}
