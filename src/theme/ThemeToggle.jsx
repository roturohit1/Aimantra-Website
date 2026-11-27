import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeContext";

export default function ThemeToggle({ anchor = false }) {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";

  return (
    <button
      type="button"
      className="am-theme-toggle"
      data-theme-anchor={anchor ? "bar" : undefined}
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      title={dark ? "Dark mode" : "Light mode"}
    >
      <Sun size={14} aria-hidden="true" className={dark ? "" : "is-on"} />
      <Moon size={14} aria-hidden="true" className={dark ? "is-on" : ""} />
      <span className="am-theme-thumb" data-side={dark ? "right" : "left"} />
    </button>
  );
}
