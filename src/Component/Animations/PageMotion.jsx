import { useEffect } from "react";
import { useLocation } from "../../navigation";

// Reveals every [data-rise] block as it scrolls into view.
// useEffect (not useLayoutEffect) so class changes never race hydration.
export default function PageMotion() {
  const { pathname } = useLocation();

  useEffect(() => {
    const nodes = document.querySelectorAll("[data-rise]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return undefined;
    }

    const seen = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          seen.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    nodes.forEach((node) => {
      const top = node.getBoundingClientRect().top;
      if (top < window.innerHeight * 0.88) node.classList.add("is-in");
      else seen.observe(node);
    });

    return () => seen.disconnect();
  }, [pathname]);

  return null;
}
