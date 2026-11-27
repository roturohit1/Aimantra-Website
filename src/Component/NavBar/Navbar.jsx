import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Link, useLocation } from "../../navigation";
import { Menu, X } from "lucide-react";
import ThemeToggle from "../../theme/ThemeToggle";
import DarkModeNudge from "../../theme/DarkModeNudge";
import { useTheme } from "../../theme/ThemeContext";
import { beginInstant } from "../../instant-route";
import "../Home/AimantraHero.css";

const NAV = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Career", to: "/career" },
  { label: "Contact", to: "/contact" },
];

function isActive(pathname, to) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function Navbar() {
  const { pathname } = useLocation();
  const router = useRouter();
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pending, setPending] = useState(null);
  const current = pending || pathname;

  useEffect(() => {
    setPending(null);
  }, [pathname]);

  const warm = (href) => router.prefetch(href);

  const go = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (event.type === "click") {
      event.preventDefault();
      if (event.detail !== 0) return;
    }
    setOpen(false);
    if (isActive(pathname, href)) {
      setPending(null);
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    setPending(href);
    beginInstant(href);
    window.scrollTo({ top: 0, behavior: "auto" });
    router.push(href);
  };

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Subtle shadow once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the menu.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`am-navbar${scrolled || open ? " is-scrolled" : ""}`}>
        <Link className="am-brand" to="/" aria-label="AiMantra home">
          <img src={`${process.env.PUBLIC_URL}/logo-mark.png`} alt="" className="am-brand-mark-img" />
          <img src={`${process.env.PUBLIC_URL}/logo-wordmark.png`} alt="AiMantra" className="am-brand-word-img" />
        </Link>

        <nav className="am-nav" aria-label="Main navigation">
          {NAV.map((item) => {
            const active = isActive(current, item.to);
            return (
              <Link
                key={item.to}
                className={active ? "active" : undefined}
                aria-current={active ? "page" : undefined}
                to={item.to}
                prefetch={false}
                onPointerEnter={() => warm(item.to)}
                onPointerDown={(event) => go(event, item.to)}
                onClick={(event) => go(event, item.to)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="am-nav-end">
          <ThemeToggle anchor />
          <Link
            className="am-proposal"
            to="/contact"
            prefetch={false}
            onPointerEnter={() => warm("/contact")}
            onPointerDown={(event) => go(event, "/contact")}
            onClick={(event) => go(event, "/contact")}
          >
            Get Free Proposal <span aria-hidden="true">↗</span>
          </Link>
          <button
            type="button"
            className="am-menu-btn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="am-mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {open && (
        <>
          <div className="am-backdrop" aria-hidden="true" onClick={() => setOpen(false)} />
          <div id="am-mobile-menu" className="am-mobile-panel">
            <div className="am-theme-row">
              <span>{theme === "dark" ? "Dark mode" : "Light mode"}</span>
              <ThemeToggle />
            </div>
            <nav aria-label="Mobile navigation">
              {NAV.map((item) => {
                const active = isActive(current, item.to);
                return (
                  <Link
                    key={item.to}
                    className={active ? "active" : undefined}
                    aria-current={active ? "page" : undefined}
                    to={item.to}
                    prefetch={false}
                    onPointerEnter={() => warm(item.to)}
                    onPointerDown={(event) => go(event, item.to)}
                    onClick={(event) => go(event, item.to)}
                  >
                    {item.label}
                    <span aria-hidden="true">→</span>
                  </Link>
                );
              })}
            </nav>
            <Link
              className="am-proposal"
              to="/contact"
              prefetch={false}
              onPointerEnter={() => warm("/contact")}
              onPointerDown={(event) => go(event, "/contact")}
              onClick={(event) => go(event, "/contact")}
            >
              Get Free Proposal <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </>
      )}
      <DarkModeNudge />
    </>
  );
}
