import { useEffect, useRef } from "react";
import "./GlobalBackgroundVideo.css";

const VIDEO = `${process.env.PUBLIC_URL}/media/site-ambient.mp4`;
const POSTER = `${process.env.PUBLIC_URL}/media/site-ambient-poster.jpg`;

export default function GlobalBackgroundVideo() {
  const videoRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.add("am-has-cinema");
    return () => document.documentElement.classList.remove("am-has-cinema");
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (reduce.matches || document.hidden) {
        video.pause();
        return;
      }
      const attempt = video.play();
      if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
    };

    sync();
    video.addEventListener("loadeddata", sync);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    return () => {
      video.removeEventListener("loadeddata", sync);
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div className="am-cinema" style={{ backgroundImage: `url(${POSTER})` }} aria-hidden="true">
      <video
        ref={videoRef}
        className="am-cinema-video"
        poster={POSTER}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source src={VIDEO} type="video/mp4" />
      </video>
      <div className="am-cinema-veil" />
      <div className="am-cinema-grade" />
    </div>
  );
}
