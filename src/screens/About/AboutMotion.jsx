import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1];

/** Fades + lifts content into place once it enters the viewport. */
export function Reveal({ as = "div", delay = 0, y = 28, className, children, ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Heading whose lines rise out of a mask. `lines` is an array of nodes;
 * each becomes one masked line. Renders as the given heading tag.
 */
export function LineHeading({ as = "h2", lines, className, onMount = false, delay = 0, id }) {
  const reduce = useReducedMotion();
  const Tag = as;
  const parent = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: delay } },
  };
  const child = {
    hidden: { y: "108%" },
    show: { y: "0%", transition: { duration: 1.05, ease: EASE } },
  };
  const trigger = onMount
    ? { initial: reduce ? false : "hidden", animate: "show" }
    : { initial: reduce ? false : "hidden", whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };
  return (
    <Tag className={className} id={id}>
      <motion.span className="ab-lines" variants={parent} {...trigger}>
        {lines.map((line, i) => (
          <span className="ab-line" key={i}>
            <motion.span className="ab-line-in" variants={child}>
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/** Image that is revealed through a rising clip mask, with optional scroll parallax. */
export function MaskImage({
  src,
  alt,
  width,
  height,
  className = "",
  imgClassName = "",
  parallax = 0,
  delay = 0,
  onMount = false,
  eager = false,
  from = "bottom",
}) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-parallax}%`, `${parallax}%`]);
  const hidden =
    from === "left" ? "inset(0% 100% 0% 0% round 14px)" : "inset(100% 0% 0% 0% round 14px)";
  const shown = "inset(0% 0% 0% 0% round 14px)";
  const trigger = onMount
    ? { animate: { clipPath: shown } }
    : { whileInView: { clipPath: shown }, viewport: { once: true, margin: "0px 0px -8% 0px" } };

  return (
    <motion.div
      ref={ref}
      className={`ab-mask ${className}`}
      initial={reduce ? false : { clipPath: hidden }}
      transition={{ duration: 1.25, delay, ease: EASE }}
      {...trigger}
    >
      <motion.img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={imgClassName}
        style={reduce || !parallax ? undefined : { y, scale: 1 + parallax / 50 }}
      />
    </motion.div>
  );
}

/** Moves children vertically at a different speed than the page while scrolling. */
export function Parallax({ speed = 40, className, children }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y }}>
      {children}
    </motion.div>
  );
}

/** Browser chrome around a product screenshot. */
export function BrowserFrame({ url, children, className = "" }) {
  return (
    <figure className={`ab-browser ${className}`}>
      <div className="ab-browser-bar" aria-hidden="true">
        <span className="ab-dots">
          <i />
          <i />
          <i />
        </span>
        {url && <span className="ab-url">{url}</span>}
      </div>
      <div className="ab-browser-body">{children}</div>
    </figure>
  );
}

export function PhoneFrame({ children, className = "" }) {
  return (
    <figure className={`ab-phone ${className}`}>
      <span className="ab-phone-notch" aria-hidden="true" />
      <div className="ab-phone-screen">{children}</div>
    </figure>
  );
}
