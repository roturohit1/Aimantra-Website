import { useEffect, useRef } from "react";
import "./GlobalBackgroundVideo.css";

const POSTER = `${process.env.PUBLIC_URL}/media/cinema-poster.jpg`;

export default function GlobalBackgroundVideo() {
  const trackRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.add("am-has-cinema");
    return () => document.documentElement.classList.remove("am-has-cinema");
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const measure = () => {
      const step = track.children[1] ? track.children[1].offsetLeft : 0;
      track.style.setProperty("--am-shift", `${step}px`);
      track.style.animationPlayState = reduce.matches || document.hidden ? "paused" : "running";
    };

    const onVisibility = () => {
      track.style.animationPlayState = document.hidden || reduce.matches ? "paused" : "running";
    };

    measure();
    window.addEventListener("resize", measure);
    document.addEventListener("visibilitychange", onVisibility);
    reduce.addEventListener("change", measure);
    return () => {
      window.removeEventListener("resize", measure);
      document.removeEventListener("visibilitychange", onVisibility);
      reduce.removeEventListener("change", measure);
    };
  }, []);

  return (
    <div className="am-cinema" aria-hidden="true">
      <div className="am-cinema-track" ref={trackRef}>
        <img className="am-cinema-tile" src={POSTER} alt="" />
        <img className="am-cinema-tile" src={POSTER} alt="" />
      </div>
      <div className="am-cinema-veil" />
      <div className="am-cinema-grade" />
    </div>
  );
}
