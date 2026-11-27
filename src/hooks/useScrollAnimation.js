import { useScroll, useTransform } from "framer-motion";

export default function useScrollAnimation() {
  const { scrollYProgress } = useScroll();

  // HERO SCALE
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 0.9]);

  // HERO FADE
  const opacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  // PARALLAX
  const y = useTransform(scrollYProgress, [0, 1], [0, -150]);

  // NAVBAR HEIGHT EFFECT
  const navScale = useTransform(scrollYProgress, [0, 0.1], [1, 0.95]);

  return { scale, opacity, y, navScale };
}