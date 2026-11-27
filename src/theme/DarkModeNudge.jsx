import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "../navigation";
import { useTheme } from "./ThemeContext";
import "./DarkModeNudge.css";

export default function DarkModeNudge() {
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [spot, setSpot] = useState(null);

  useEffect(() => {
    if (!onHome || theme !== "light") {
      setOpen(false);
      return undefined;
    }
    const timer = window.setTimeout(() => setOpen(true), 1200);
    return () => window.clearTimeout(timer);
  }, [onHome, theme]);

  const place = useCallback(() => {
    const button = document.querySelector('[data-theme-anchor="bar"]');
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const cardWidth = Math.min(340, window.innerWidth - 24);
    const center = rect.left + rect.width / 2;
    const left = Math.min(Math.max(12, center - cardWidth / 2), window.innerWidth - cardWidth - 12);
    setSpot({
      top: rect.bottom + 18,
      left,
      width: cardWidth,
      pointer: center,
      compact: window.innerWidth < 560,
    });
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, place]);

  useEffect(() => {
    const button = document.querySelector('[data-theme-anchor="bar"]');
    if (!button) return undefined;
    button.classList.toggle("is-nudge", open);
    return () => button.classList.remove("is-nudge");
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function dismiss() {
    setOpen(false);
  }

  function switchNow() {
    toggle();
    dismiss();
  }

  if (!open || !spot || theme !== "light") return null;

  return createPortal(
    <div className="am-nudge-layer">
      <aside
        className="am-nudge"
        style={{ top: spot.top, left: spot.left, width: spot.width }}
        role="dialog"
        aria-labelledby="am-nudge-title"
      >
        <span
          className="am-nudge-arrow"
          style={{ left: spot.pointer - spot.left }}
          aria-hidden="true"
        />
        <div className="am-nudge-sky" aria-hidden="true">
          <span className="am-nudge-star" style={{ top: 22, left: 28 }} />
          <span className="am-nudge-star is-dim" style={{ top: 46, left: 64 }} />
          <span className="am-nudge-star" style={{ top: 18, left: 118 }} />
          <span className="am-nudge-star is-dim" style={{ top: 58, left: 150 }} />
          <svg className="am-nudge-moon" viewBox="0 0 48 48" fill="none">
            <path
              d="M30 8.5A16 16 0 1 0 39.2 28 12.5 12.5 0 0 1 30 8.5Z"
              fill="#F4F7FB"
            />
          </svg>
        </div>
        <button type="button" className="am-nudge-close" onClick={dismiss} aria-label="Dismiss dark mode tip">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2.2 2.2l7.6 7.6M9.8 2.2l-7.6 7.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </button>
        <div className="am-nudge-body">
          <p className="am-nudge-kicker">Night view</p>
          <h2 id="am-nudge-title">See it after dark.</h2>
          <p className="am-nudge-copy">
            Quieter contrast for late reviews and client walkthroughs.
          </p>
          <p className="am-nudge-direction">
            {spot.compact
              ? "The switch is at the top right."
              : "The switch is in the top bar, just left of Get Free Proposal."}
          </p>
          <div className="am-nudge-actions">
            <button type="button" className="am-nudge-go" onClick={switchNow}>
              Enter night view
            </button>
            <button type="button" className="am-nudge-later" onClick={dismiss}>
              Stay in light
            </button>
          </div>
        </div>
      </aside>
    </div>,
    document.body
  );
}
