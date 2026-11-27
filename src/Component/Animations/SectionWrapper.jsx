import { motion, useReducedMotion } from "framer-motion";

// Gentle reveal for homepage sections. A shorter travel distance than before
// (24px instead of 60px) reads as polish rather than motion for its own sake,
// and users who ask for reduced motion get the content without movement.
const FROM = {
  up: { y: 48, x: 0, scale: 0.985 },
  left: { y: 0, x: -48, scale: 1 },
  right: { y: 0, x: 48, scale: 1 },
  scale: { y: 24, x: 0, scale: 0.96 },
};

export default function SectionWrapper({ children, from = "up" }) {
  const reduce = useReducedMotion();
  const offset = FROM[from] || FROM.up;

  if (reduce) return <div>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      transition={{
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </motion.div>
  );
}
