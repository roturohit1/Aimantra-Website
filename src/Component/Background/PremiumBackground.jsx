import { useEffect } from "react";
import "./PremiumBackground.css";

/**
 * Site-wide live background.
 * Fixed, pointer-events none, painted only with CSS gradients and transforms.
 * No video, no canvas loop, no per-frame JavaScript.
 */
export default function PremiumBackground() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("am-has-bg");
    return () => root.classList.remove("am-has-bg");
  }, []);

  return (
    <div className="am-bg" aria-hidden="true">
      <div className="am-bg-stage">
        <div className="am-bg-sheet am-bg-sheet-a" />
        <div className="am-bg-sheet am-bg-sheet-b" />
        <div className="am-bg-sheet am-bg-sheet-c" />
        <div className="am-bg-pane am-bg-pane-a" />
        <div className="am-bg-pane am-bg-pane-b" />
        <div className="am-bg-sheen" />
        <span className="am-bg-mote" />
        <span className="am-bg-mote" />
        <span className="am-bg-mote" />
        <span className="am-bg-mote" />
        <span className="am-bg-mote" />
      </div>
      <div className="am-bg-grid" />
      <div className="am-bg-grain" />
      <div className="am-bg-veil" />
    </div>
  );
}
