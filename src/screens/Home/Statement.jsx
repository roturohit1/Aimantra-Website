import { useEffect, useRef } from "react";
import { Eyebrow } from "../../ui/kit";
import Reveal from "../../ui/Reveal";
import { prefersReducedMotion } from "../../ui/observe";

const TEXT =
  "Most software asks a business to change how it works. We do it the other way round: we learn how the work actually happens, the people, the paperwork, the decisions, and build the software around it.";

const PILLARS = [
  {
    title: "We understand the problem.",
    text: "Conversations with the people closest to the work come before any screen. The brief is where we start; how the job really gets done is the specification.",
  },
  {
    title: "We build it properly.",
    text: "Websites, web and mobile apps and custom systems, engineered to be maintained and extended, not just demoed.",
  },
  {
    title: "We help you move forward.",
    text: "Launch is the beginning: onboarding, support and improvements guided by how people actually use the product.",
  },
];

/** Words brighten as the statement scrolls through the viewport. */
function ScrollWords({ text, className }) {
  const ref = useRef(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const spans = Array.from(el.querySelectorAll("[data-w]"));
    if (prefersReducedMotion()) {
      spans.forEach((s) => s.classList.add("is-lit"));
      return undefined;
    }
    let frame = 0;
    let last = -1;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.3)));
      const lit = Math.round(p * spans.length * 1.25);
      if (lit === last) return;
      last = lit;
      spans.forEach((s, i) => s.classList.toggle("is-lit", i < lit));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <h2 ref={ref} className={className} id="statement-title">
      {words.map((w, i) => (
        <span key={`${w}-${i}`} data-w="">
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </h2>
  );
}

export default function Statement() {
  return (
    <section className="section statement" aria-labelledby="statement-title">
      <div className="wrap">
        <Reveal>
          <Eyebrow index="01">Approach</Eyebrow>
        </Reveal>
        <ScrollWords text={TEXT} className="statement__text" />
        <ol className="pillars">
          {PILLARS.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i} className="pillars__item">
              <span className="pillars__n">0{i + 1}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
