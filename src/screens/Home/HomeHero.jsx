import { useEffect, useRef, useState } from "react";
import { ButtonLink, Eyebrow, TextLink } from "../../ui/kit";
import { PhoneFrame, BrowserFrame, pub } from "../../ui/Media";
import { prefersReducedMotion } from "../../ui/observe";
import { PROJECTS, byId } from "../../data/work";
import HeroFilm from "./HeroFilm";
import { Link } from "../../navigation";

const REEL = { src: "/work/showreel.mp4", poster: "/work/showreel.webp", cut: 7.6 };

/** Segments inside the combined showreel — phone + URL bar follow the same beat. */
const REEL_BEATS = [
  { id: "ayurmuni", until: REEL.cut },
  { id: "consultai", until: Number.POSITIVE_INFINITY },
];

function beatAt(time) {
  return REEL_BEATS.find((b) => time < b.until)?.id || REEL_BEATS[0].id;
}

/** Showreel recorded from the live AyurMuni and Consult AI sites. The address bar and phone follow the footage. */
function HeroReel({ onBeat }) {
  const video = useRef(null);
  const [host, setHost] = useState(byId.ayurmuni.host);
  const [still, setStill] = useState(false);
  const beatRef = useRef("ayurmuni");

  useEffect(() => {
    if (prefersReducedMotion() || navigator.connection?.saveData) {
      setStill(true);
      onBeat?.("ayurmuni");
      return undefined;
    }
    const v = video.current;
    if (!v) return undefined;
    const sync = (time) => {
      const id = beatAt(time);
      setHost(byId[id].host);
      if (beatRef.current !== id) {
        beatRef.current = id;
        onBeat?.(id);
      }
    };
    const onTime = () => sync(v.currentTime || 0);
    v.addEventListener("timeupdate", onTime);
    const p = v.play?.();
    if (p && p.catch) p.catch(() => {});
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const q = v.play?.();
        if (q && q.catch) q.catch(() => {});
      } else v.pause();
    });
    io.observe(v);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      io.disconnect();
    };
  }, [onBeat]);

  return (
    <figure className="frame hero__reel" style={{ margin: 0 }}>
      <div className="frame__bar" aria-hidden="true">
        <span className="frame__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="frame__url">{host}</span>
        <span className="hero__rec">Live site</span>
      </div>
      <div className="frame__media">
        {still ? (
          <img src={pub(REEL.poster)} alt="AyurMuni home page, recorded from the live site" />
        ) : (
          <video
            ref={video}
            src={pub(REEL.src)}
            poster={pub(REEL.poster)}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            aria-label="Showreel recorded from the live AyurMuni and Consult AI websites"
          />
        )}
      </div>
    </figure>
  );
}

export default function HomeHero() {
  const stage = useRef(null);
  const hero = useRef(null);
  const [reelBeat, setReelBeat] = useState("ayurmuni");
  const phoneProject = byId[reelBeat] || byId.ayurmuni;

  // Scroll-linked: the film dims and drifts as the hero leaves; the product
  // stage straightens out of a slight tilt as it arrives. Transforms only.
  useEffect(() => {
    const el = stage.current;
    const h = hero.current;
    if (!el || !h || prefersReducedMotion()) {
      el?.style.setProperty("--p", "1");
      return undefined;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight || 1;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--p", Math.min(1, Math.max(0, 1 - (r.top - vh * 0.2) / (vh * 0.7))).toFixed(3));
      const hr = h.getBoundingClientRect();
      h.style.setProperty("--hp", Math.min(1, Math.max(0, -hr.top / Math.max(1, hr.height))).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <section className="hero tone-night" data-tone="dark" aria-labelledby="hero-title" ref={hero}>
        <HeroFilm />

        <div className="wrap hero__inner">
          <div className="hero__kicker hero-in" style={{ "--i": 0 }}>
            <Eyebrow>Software development studio · Gurugram</Eyebrow>
          </div>
          <h1 id="hero-title" className="t-hero hero__title">
            <span className="hero__line">
              <span style={{ "--i": 1 }}>Software shaped around</span>
            </span>{" "}
            <span className="hero__line">
              <span style={{ "--i": 2 }} className="hero__soft">
                the way your business works.
              </span>
            </span>
          </h1>
          <div className="hero__row hero-in" style={{ "--i": 4 }}>
            <p className="hero__lead">
              Websites, web and mobile apps and custom software, designed and engineered by one team. Our work already
              runs AyurMuni, Consult AI and the enterprise portals teams sign into every day.
            </p>
            <div className="hero__ctas">
              <ButtonLink to="/contact">Get a free proposal</ButtonLink>
              <a className="btn btn--ghost" href="#work">
                See the work
              </a>
            </div>
          </div>
        </div>

        <div className="hero__foot hero-in" style={{ "--i": 6 }}>
          <div className="wrap hero__foot-in">
            <p className="hero__foot-label">
              <span className="chip chip--live">Live in production</span>
            </p>
            <ul className="hero__proof">
              {PROJECTS.map((p) => (
                <li key={p.id}>
                  <Link to={p.caseStudy || `/projects#${p.id}`}>{p.short || p.name}</Link>
                </li>
              ))}
            </ul>
            <a href="#showreel" className="hero__cue" aria-label="Scroll to the showreel">
              <span aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section id="showreel" className="reelsec" aria-label="Showreel recorded from our live products">
        <div className="wrap reelsec__head">
          <p className="reelsec__label">
            <span>Showreel</span> Recorded from the live sites, not mock-ups.
          </p>
          <TextLink to="/projects">All projects</TextLink>
        </div>
        <div className="wrap hero__stagewrap">
          <div className="hero__stage" ref={stage}>
            <div className="hero__rig">
              <div className="hero__main">
                <HeroReel onBeat={setReelBeat} />
              </div>
              <div className="hero__phone" data-project={phoneProject.id}>
                <PhoneFrame key={phoneProject.id} src={phoneProject.mobile} alt={phoneProject.mobileAlt} eager />
              </div>
              <div className="hero__aside">
                <BrowserFrame url="cipl.aimantrahrms.com" src="/work/hrms-desktop.webp" alt="CIPL HRMS sign-in" light />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
