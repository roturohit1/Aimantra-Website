import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "../../ui/kit";
import Reveal from "../../ui/Reveal";
import { pub } from "../../ui/Media";
import { prefersReducedMotion } from "../../ui/observe";
import { Link } from "../../navigation";
import { useCmsProjectMap, useCmsServices, useCmsSite } from "../../data/cms";
import { ArrowRight } from "lucide-react";

/** Phrase set in italic Mantra Blue inside the quote (skipped if the quote changes). */
const EMPHASIS = "designed with care";

function QuoteText({ text }) {
  const i = text.indexOf(EMPHASIS);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <em>{EMPHASIS}</em>
      {text.slice(i + EMPHASIS.length)}
    </>
  );
}

export default function Leadership({ index = "06", link = true }) {
  const [failed, setFailed] = useState(false);
  const frame = useRef(null);
  const site = useCmsSite();
  const CEO = site.ceo;
  const { projects } = useCmsProjectMap();
  const { data: SERVICES } = useCmsServices();
  const FACTS = [
    { n: String(projects.length).padStart(2, "0"), l: "Live products" },
    { n: String(SERVICES.length).padStart(2, "0"), l: "Core services" },
    { n: "GGN", l: "Gurugram studio" },
  ];

  // Gentle parallax: the portrait drifts a few percent inside its frame as the section passes.
  useEffect(() => {
    const el = frame.current;
    if (!el || prefersReducedMotion()) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const p = Math.max(-1, Math.min(1, ((r.top + r.height / 2) / vh - 0.5) * 2));
      el.style.setProperty("--lp", p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="leadership" className="section lead" aria-labelledby="lead-title">
      <div className="lead__bg" aria-hidden="true" />
      <div className="wrap lead__grid">
        <Reveal mask className="lead__photo">
          <figure ref={frame} className="lead__frame">
            <span className="lead__offset" aria-hidden="true" />
            <div className="lead__img">
              {failed ? (
                <div className="lead__fallback" aria-hidden="true">
                  SB
                </div>
              ) : (
                <div className="lead__par">
                  <img
                    src={pub(CEO.image)}
                    alt={`${CEO.name}, ${CEO.role} of AiMantra`}
                    width="954"
                    height="960"
                    loading="lazy"
                    decoding="async"
                    onError={() => setFailed(true)}
                  />
                </div>
              )}
              <span className="lead__vignette" aria-hidden="true" />
            </div>
            <figcaption className="lead__chip">
              <span className="lead__chip-dot" aria-hidden="true" />
              {CEO.role}
            </figcaption>
          </figure>
        </Reveal>

        <div className="lead__copy">
          <Reveal>
            <Eyebrow index={index}>Founder</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <blockquote className="lead__quote">
              <span className="lead__mark" aria-hidden="true">
                “
              </span>
              <p>
                <QuoteText text={CEO.quote} />”
              </p>
            </blockquote>
          </Reveal>
          <Reveal delay={2}>
            <p className="lead__body">{CEO.body}</p>
          </Reveal>
          <Reveal delay={2} as="ul" className="lead__facts" aria-label="AiMantra at a glance">
            {FACTS.map((f) => (
              <li key={f.l}>
                <b>{f.n}</b>
                <span>{f.l}</span>
              </li>
            ))}
          </Reveal>
          <Reveal delay={3} className="lead__sign">
            <div className="lead__who">
              <h2 id="lead-title" className="lead__name">
                {CEO.name}
              </h2>
              <p className="lead__role">{CEO.role}, AiMantra</p>
            </div>
            {link && (
              <Link className="lead__link" to="/about">
                <span>About AiMantra</span>
                <span className="lead__link-icon" aria-hidden="true">
                  <ArrowRight size={15} strokeWidth={2} />
                </span>
              </Link>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
