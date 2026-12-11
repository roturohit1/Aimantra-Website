import { useEffect, useRef, useState } from "react";
import { pub } from "../../ui/Media";
import { prefersReducedMotion } from "../../ui/observe";

/**
 * Full-bleed cinematic background for the home hero.
 * Film: "aimantra-spark-hero" (46 s, with a music track in the original), re-encoded
 * without audio as VP9 WebM + H.264 MP4 at 1080p and 720p, faststart, with posters
 * taken from its first frame.
 *
 * - Phones (<768px), reduced motion, Save-Data and slow connections get the still poster only.
 * - Sources are in the markup from the first render (no waiting for window load / idle).
 * - Muted + playsInline so browsers allow autoplay.
 * - The film fades in from the poster once it can play, and pauses when it is
 *   off-screen or the tab is hidden.
 */
const FILM = {
  webm: "/media/spark-hero-1080.webm",
  mp4: "/media/spark-hero-1080.mp4",
  webmSmall: "/media/spark-hero-720.webm",
  mp4Small: "/media/spark-hero-720.mp4",
  posterAvif: "/media/spark-hero-poster.avif",
  poster: "/media/spark-hero-poster.webp",
  posterJpg: "/media/spark-hero-poster.jpg",
  posterSmall: "/media/spark-hero-poster-960.webp",
  posterSmallJpg: "/media/spark-hero-poster-960.jpg",
};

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
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (still || !v) return undefined;
    const onReady = () => setReady(true);
    v.addEventListener("canplay", onReady);
    if (v.readyState >= 3) onReady();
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
  }, [still]);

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
            poster={pub(small ? FILM.posterSmall : FILM.posterJpg)}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            disablePictureInPicture
          >
            {small ? (
              <>
                <source src={pub(FILM.webmSmall)} type="video/webm" />
                <source src={pub(FILM.mp4Small)} type="video/mp4" />
              </>
            ) : (
              <>
                <source src={pub(FILM.webm)} type="video/webm" />
                <source src={pub(FILM.mp4)} type="video/mp4" />
              </>
            )}
          </video>
        )}
      </div>
      <div className="film__shade" />
    </div>
  );
}
