import { Eyebrow, TextLink } from "../../ui/kit";
import Reveal from "../../ui/Reveal";
import { BrowserFrame } from "../../ui/Media";
import { byId } from "../../data/work";

function Spread({ p, index, reverse = false }) {
  const screens = p.screens;
  const useScreens = !p.reel && !!screens?.length;
  return (
    <article
      className={`spread${reverse ? " spread--rev" : ""}${useScreens ? " spread--screens" : ""}`}
      aria-labelledby={`spread-${p.id}`}
    >
      <Reveal mask className="spread__media zoom">
        {p.reel ? (
          <BrowserFrame
            url={p.host}
            video={p.reel}
            poster={p.poster}
            src={p.desktop}
            alt={`${p.name}, recorded from the live site`}
            light
            rate={p.reelRate}
            ratio={p.reelRatio}
          />
        ) : screens?.length ? (
          <div className="bd-screens">
            {screens.map((s) => (
              <BrowserFrame key={s.src} url={p.host} src={s.src} alt={s.alt} light ratio={s.ratio} />
            ))}
          </div>
        ) : (
          <BrowserFrame url={p.host} src={p.desktop} alt={p.alt} light />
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
    <article className="portal" aria-labelledby={`portal-${p.id}`}>
      <Reveal mask delay={i} className="portal__media zoom">
        <BrowserFrame url={p.host} src={p.desktop} alt={p.alt} light position={p.cropped ? "center" : "top center"} />
      </Reveal>
      <Reveal delay={i + 1} className="portal__body">
        <p className="portal__kind">{p.sector}</p>
        <h3 id={`portal-${p.id}`} className="portal__title">
          {p.name}
        </h3>
        <p className="portal__text">{p.summary}</p>
        <div className="portal__links">
          {p.caseStudy && <TextLink to={p.caseStudy}>Case study</TextLink>}
          <TextLink href={p.url} muted>
            Portal
          </TextLink>
        </div>
      </Reveal>
    </article>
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
          <header className="portals__head">
            <Reveal className="portals__meta">
              <p className="spread__meta">
                <span>03–05</span>Enterprise portals
              </p>
            </Reveal>
            <Reveal delay={1} className="portals__title">
              <h3 className="t-h3">Some of our most important work sits behind a sign-in.</h3>
            </Reveal>
            <Reveal delay={2} className="portals__aside">
              <p>Only the sign-in screens are shown here — the working product holds client data.</p>
            </Reveal>
          </header>
          <div className="portals__grid">
            {[
              {
                ...byId.bd,
                name: byId.bd.short,
                desktop: "/work/bd-desktop.webp",
                alt: "Business Development Portal sign-in",
                summary:
                  "A tender-management workspace where the team searches portals, tracks pipeline stages, and manages bids in one place.",
              },
              byId.hrms,
              byId.dpr,
            ].map((p, i) => (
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
