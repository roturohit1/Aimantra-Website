import { Link } from "../../../navigation";
import { ArrowUpRight, Lock } from "lucide-react";
import { BrowserFrame, LineHeading, MaskImage, Parallax, PhoneFrame, Reveal } from "../AboutMotion";
import { ENTERPRISE, FEATURED, img } from "../aboutData";

function Featured({ p, flip }) {
  return (
    <article className={`ab-feature ${flip ? "is-flip" : ""}`} aria-labelledby={`ab-f-${p.id}`}>
      <div className="ab-feature-media">
        <BrowserFrame url={new URL(p.href).host.replace(/^www\./, "")} className="ab-feature-main">
          <MaskImage src={img(p.main.src)} alt={p.main.alt} width={1600} height={1000} parallax={4} from={flip ? "left" : "bottom"} />
        </BrowserFrame>
        <Parallax speed={50} className={`ab-feature-second ${p.second.phone ? "is-phone" : ""}`}>
          {p.second.phone ? (
            <PhoneFrame>
              <img src={img(p.second.src)} alt={p.second.alt} width={600} height={1298} loading="lazy" decoding="async" />
            </PhoneFrame>
          ) : (
            <BrowserFrame className="is-strip">
              <img src={img(p.second.src)} alt={p.second.alt} width={p.second.w} height={p.second.h} loading="lazy" decoding="async" />
            </BrowserFrame>
          )}
        </Parallax>
      </div>

      <div className="ab-feature-copy">
        <Reveal as="p" className="ab-feature-sector">
          {p.sector}
        </Reveal>
        <Reveal as="h3" id={`ab-f-${p.id}`} className="ab-feature-name" delay={0.05}>
          {p.name}
        </Reveal>
        <Reveal as="p" className="ab-feature-lead" delay={0.1}>
          {p.lead}
        </Reveal>
        <Reveal delay={0.15}>
          <p className="ab-svc-label">What we built</p>
          <ul className="ab-feature-built">
            {p.built.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="ab-feature-foot" delay={0.2}>
          <a className="ab-link" href={p.href} target="_blank" rel="noopener noreferrer">
            {p.hrefLabel}
            <ArrowUpRight size={17} aria-hidden="true" />
            <span className="ab-sr"> (opens in a new tab)</span>
          </a>
          {p.note && <span className="ab-feature-note">{p.note}</span>}
        </Reveal>
      </div>
    </article>
  );
}

export default function AboutWork() {
  return (
    <section className="ab-section ab-work" id="ab-work" aria-labelledby="ab-work-title">
      <div className="ab-wrap">
        <div className="ab-section-head ab-work-head">
          <p className="ab-kicker">
            <span>04</span> Our work in action
          </p>
          <LineHeading
            id="ab-work-title"
            className="ab-h2"
            lines={["Real products.", <>Real screens. <em className="ab-serif">Live today.</em></>]}
          />
          <Reveal as="p" className="ab-section-intro" delay={0.1}>
            No mock-ups, no stock photos. These are screens from products we have designed, built and
            shipped, from a consumer health platform to AI-assisted tools for infrastructure teams.
          </Reveal>
        </div>

        {FEATURED.map((p, i) => (
          <Featured key={p.id} p={p} flip={i % 2 === 1} />
        ))}

        <div className="ab-ent" id="ab-enterprise">
          <div className="ab-ent-head">
            <Reveal as="h3" className="ab-ent-title">
              Some of our most important work sits <em className="ab-serif">behind a login.</em>
            </Reveal>
            <Reveal as="p" className="ab-ent-intro" delay={0.08}>
              Private, role-based systems that teams run their day on. You are seeing the public sign-in
              screens; what's behind them belongs to each client's team.
            </Reveal>
          </div>

          <ul className="ab-ent-list">
            {ENTERPRISE.map((e, i) => (
              <Reveal as="li" key={e.id} className="ab-ent-item" delay={i * 0.1}>
                <div className="ab-ent-shot">
                  <img src={img(e.src)} alt={e.alt} width={1600} height={1000} loading="lazy" decoding="async" />
                  <span className="ab-ent-lock">
                    <Lock size={13} aria-hidden="true" /> Private portal
                  </span>
                </div>
                <p className="ab-ent-kind">{e.kind}</p>
                <h4 className="ab-ent-name">{e.name}</h4>
                <p className="ab-ent-text">{e.text}</p>
                <div className="ab-ent-links">
                  {e.links.map((l) =>
                    l.to ? (
                      <Link key={l.label} to={l.to} className="ab-link">
                        {l.label}
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    ) : (
                      <a key={l.label} href={l.href} className="ab-link" target="_blank" rel="noopener noreferrer">
                        {l.label}
                        <ArrowUpRight size={16} aria-hidden="true" />
                        <span className="ab-sr"> (opens in a new tab)</span>
                      </a>
                    )
                  )}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
