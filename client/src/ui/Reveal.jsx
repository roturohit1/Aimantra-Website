import { useEffect, useRef } from "react";
import { observe, prefersReducedMotion } from "./observe";

/**
 * Fades/rises its content in once, the first time it scrolls into view.
 * `mask` uses the image unmask variant. `delay` is a step (×90 ms).
 */
export default function Reveal({ as: Tag = "div", delay = 0, mask = false, className = "", style, children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (prefersReducedMotion()) {
      el.classList.add("is-in");
      return undefined;
    }
    const show = () => {
      el.classList.add("is-in");
      window.setTimeout(() => el.classList.add("rv-done"), 1300 + delay * 80);
    };
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
      // Already on screen at mount: reveal on the next frame so the transition plays.
      const id = requestAnimationFrame(show);
      return () => cancelAnimationFrame(id);
    }
    let stop = () => {};
    let done = false;
    stop = observe(el, (entry) => {
      if (entry.isIntersecting && !done) {
        done = true;
        show();
        stop();
      }
    });
    return () => stop();
  }, [delay]);

  return (
    <Tag
      ref={ref}
      className={`${mask ? "rv-mask" : "rv"} ${className}`.trim()}
      style={delay ? { ...style, "--d": delay } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
