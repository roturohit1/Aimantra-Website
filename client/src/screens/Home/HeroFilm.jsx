import { useEffect, useRef, useState } from "react";
import { pub } from "../../ui/Media";
import { prefersReducedMotion } from "../../ui/observe";

/**
 * Full-bleed cinematic background for the home hero.
 * Film: an abstract blue glass-and-steel architectural render generated for
 * AiMantra (see public/media/CREDITS.md), encoded as VP9 WebM + H.264 MP4 at
 * 1080p and 720p with a seamless 20 s boomerang loop.
 *
 * - Phones (<768px), reduced motion, Save-Data and slow connections get the still poster only.
 * - Sources are attached after mount, chosen by viewport, so nothing competes with first paint.
 * - The film fades in from the poster once it can play, and pauses when it is
 *   off-screen or the tab is hidden.
 */
const FILM = {
  webm: "",
  mp4: "/media/aimantra-spark-hero-with-music (1).mp4",
  webmSmall: "",
  mp4Small: "/media/aimantra-spark-hero-with-music (1).mp4",
  posterAvif: "",
  poster: "",
};

// const FILM = {
//   webm: "",
//   mp4: "/media/aimantra-spark-hero-with-music (1).mp4",
//   webmSmall: "",
//   mp4Small: "/media/aimantra-spark-hero-with-music (1).mp4",
//   posterAvif: "/media/hero-glass-poster.avif",
//   poster: "/media/hero-glass-poster.webp",
//   posterJpg: "/media/hero-glass-poster.jpg",
//   posterSmall: "/media/hero-glass-poster-960.webp",
//   posterSmallJpg: "/media/hero-glass-poster-960.jpg",
// };


function connection() {
  return typeof navigator !== "undefined" ? navigator.connection : undefined;
}

function wantsStill() {
  if (typeof window === "undefined") return true;
  if (prefersReducedMotion()) return true;
  const c = connection();
  if (c?.saveData) return true;
  if (/(^|-)(2g|3g)$/.test(c?.effectiveType || "")) return true;
  return !window.matchMedia?.("(min-width: 768px)").matches;
}

// Tablets and small laptops get the lighter 720p encodes.
function wantsSmall() {
  if (typeof window === "undefined") return false;
  return window.innerWidth * (window.devicePixelRatio || 1) < 1100;
}

export default function HeroFilm() {
  const video = useRef(null);
  const [still] = useState(wantsStill);
  const [small] = useState(wantsSmall);
  const [armed, setArmed] = useState(false);
  const [ready, setReady] = useState(false);

  // Attach the sources once the page has loaded (or on idle), not during first paint.
  useEffect(() => {
    if (still) return undefined;
    let idle = 0;
    const arm = () => {
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(() => setArmed(true), { timeout: 1500 });
      else idle = window.setTimeout(() => setArmed(true), 200);
    };
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    return () => {
      window.removeEventListener("load", arm);
      if (idle) (window.cancelIdleCallback || window.clearTimeout)(idle);
    };
  }, [still]);

  useEffect(() => {
    const v = video.current;
    if (still || !armed || !v) return undefined;
    const onReady = () => setReady(true);
    v.addEventListener("canplay", onReady);
    if (v.readyState >= 3) onReady();
    v.load();
    const play = () => {
      const p = v.play?.();
      if (p && p.catch) p.catch(() => {});
    };
    play();
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : v.pause()), { threshold: 0.02 });
    io.observe(v);
    const onVis = () => (document.hidden ? v.pause() : play());
    document.addEventListener("visibilitychange", onVis);
    return () => {
      v.removeEventListener("canplay", onReady);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [still, armed]);

  return (
    <div className="film" aria-hidden="true">
      <div className="film__media">
        <picture>
          <source media="(max-width: 767px)" srcSet={pub(FILM.posterSmall)} type="image/webp" />
          <source media="(max-width: 767px)" srcSet={pub(FILM.posterSmallJpg)} type="image/jpeg" />
          <source srcSet={pub(FILM.posterAvif)} type="image/avif" />
          <source srcSet={pub(FILM.poster)} type="image/webp" />
          <img className="film__poster" src={pub(FILM.posterJpg)} alt="" fetchpriority="high" decoding="async" />
        </picture>
        {!still && (
          <video
            ref={video}
            className={`film__video${ready ? " is-ready" : ""}`}
            // muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            disablePictureInPicture
          >
            {armed &&
              (small ? (
                <>
                  <source src={pub(FILM.webmSmall)} type="video/webm" />
                  <source src={pub(FILM.mp4Small)} type="video/mp4" />
                </>
              ) : (
                <>
                  <source src={pub(FILM.webm)} type="video/webm" />
                  <source src={pub(FILM.mp4)} type="video/mp4" />
                </>
              ))}
          </video>
        )}
      </div>
      <div className="film__shade" />
    </div>
  );
}
