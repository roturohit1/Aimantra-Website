import { useEffect, useRef } from "react";
import { Link } from "../../../navigation";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

const VIDEO = `${process.env.PUBLIC_URL}/media/site-ambient.mp4`;
const POSTER = `${process.env.PUBLIC_URL}/media/site-ambient-poster.jpg`;

const LINES = [
  "We start with",
  "the work",
  "already in motion.",
];

export default function AboutHero() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const videoRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.04, 1.16]);
  const shift = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -48]);
  const copyY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -36]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    if (reduce) {
      video.pause();
      video.removeAttribute("autoplay");
      return undefined;
    }
    const play = () => {
      const attempt = video.play();
      if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
    };
    play();
    video.addEventListener("loadeddata", play);
    const onVisible = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) play();
        else if (entry.boundingClientRect.height > 0) video.pause();
      });
    };
    const observer = new IntersectionObserver(onVisible, { threshold: 0.2 });
    observer.observe(video);
    return () => {
      video.removeEventListener("loadeddata", play);
      observer.disconnect();
    };
  }, [reduce]);

  const goToStory = (event) => {
    const el = document.getElementById("ab-story-title");
    if (!el) return;
    event.preventDefault();
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <section className="ab-film" ref={ref} aria-labelledby="ab-hero-title">
      <motion.div className="ab-film-stage" style={{ scale, y: shift }} aria-hidden="true">
        <video
          ref={videoRef}
          className="ab-film-video"
          poster={POSTER}
          autoPlay={!reduce}
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src={VIDEO} type="video/mp4" />
        </video>
        <div className="ab-film-grade" />
      </motion.div>

      <motion.div className="ab-film-copy" style={{ y: copyY, opacity: copyOpacity }}>
        <div className="ab-film-top">
          <p className="ab-film-kicker">
            <span aria-hidden="true" />
            About AiMantra
          </p>
          <p className="ab-film-loc">Gurugram, India</p>
        </div>

        <h1 id="ab-hero-title" className="ab-film-title">
          {LINES.map((line, index) => (
            <span className="ab-film-line" key={line}>
              <motion.span
                className="ab-film-line-in"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, delay: 0.12 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                {index === 2 ? (
                  <>
                    <em className="ab-serif">already</em> in motion.
                  </>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="ab-film-lead"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          AiMantra is a software company in Gurugram. We learn how a business actually runs, then
          build the website, application, or system that fits that work.
        </motion.p>

        <motion.div
          className="ab-film-actions"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.64, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link to="/contact" className="ab-btn ab-btn-primary">
            Start a conversation
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a href="#ab-story-title" onClick={goToStory} className="ab-btn ab-btn-ghost ab-film-ghost">
            Read the story
          </a>
        </motion.div>
      </motion.div>

      <div className="ab-film-foot">
        <p>Websites · Applications · Custom software</p>
        <a href="#ab-story-title" onClick={goToStory} className="ab-film-down">
          <span>Continue</span>
          <i aria-hidden="true" />
        </a>
      </div>
      <div className="ab-film-exit" aria-hidden="true" />
    </section>
  );
}
