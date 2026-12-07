import { useEffect, useRef } from "react";
import { Eyebrow } from "../../ui/kit";
import Reveal from "../../ui/Reveal";
import { prefersReducedMotion } from "../../ui/observe";
import { TAGLINE } from "../../data/company";

/**
 * The statement, split into phrases so the key ones can carry an accent:
 *   em  = italic serif in Mantra Blue; key = underlined in Ai Crimson.
 * Joined with spaces it reads exactly as the original sentence.
 */
const PHRASES = [
  { t: "Most software asks a business to change how it works. We do it" },
  { t: "the other way round:", c: "em", glue: true },
  { t: "we learn how the work actually happens," },
  { t: "the people, the paperwork, the decisions,", c: "key" },
  { t: "and build the software" },
  { t: "around it.", c: "em", glue: true },
];

const WORDS = PHRASES.flatMap((p) =>
  p.glue ? [{ w: p.t, c: p.c, glue: true }] : p.t.split(" ").map((w) => ({ w, c: p.c }))
);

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

const clamp01 = (n) => Math.min(1, Math.max(0, n));

/**
 * Words brighten as the statement scrolls through the viewport. Each word eases
 * in over a short run of neighbours (a soft leading edge, not a hard step), and
 * the overall reading progress is published as --read on the section for the rail.
 */
function ScrollWords({ className }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const section = el.closest(".statement");
    const spans = Array.from(el.querySelectorAll("[data-w]"));
    if (prefersReducedMotion()) {
      spans.forEach((s) => s.style.setProperty("--o", "1"));
      section?.style.setProperty("--read", "1");
      return undefined;
    }
    const n = spans.length;
    const EDGE = 3.5; // words in the soft leading edge
    let frame = 0;
    let lastHead = -99;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const p = clamp01((vh * 0.82 - r.top) / (r.height + vh * 0.22));
      const head = p * (n + EDGE) * 1.12; // reaches the end a little early
      if (Math.abs(head - lastHead) < 0.02) return;
      lastHead = head;
      section?.style.setProperty("--read", p.toFixed(3));
      for (let i = 0; i < n; i += 1) {
        spans[i].style.setProperty("--o", clamp01((head - i) / EDGE).toFixed(3));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <h2 ref={ref} className={className} id="statement-title">
      {WORDS.map(({ w, c, glue }, i) => (
        <span key={`${w}-${i}`} data-w="" className={[c && `sw--${c}`, glue && "sw--glue"].filter(Boolean).join(" ") || undefined}>
          {w}
          {i < WORDS.length - 1 ? " " : ""}
        </span>
      ))}
    </h2>
  );
}

export default function Statement() {
  return (
    <section className="section statement" aria-labelledby="statement-title">
      <div className="statement__bg" aria-hidden="true" />
      <div className="wrap">
        <div className="statement__grid">
          <div className="statement__railwrap">
          <aside className="statement__rail">
            <Reveal>
              <Eyebrow index="01">Approach</Eyebrow>
            </Reveal>
            <span className="statement__read" aria-hidden="true">
              <span />
            </span>
            <Reveal delay={2} as="p" className="statement__tag">
              {TAGLINE}
            </Reveal>
          </aside>
          </div>

          <ScrollWords className="statement__text" />

          <Reveal as="p" className="statement__sub">
            How we work
          </Reveal>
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
      </div>
    </section>
  );
}
