import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "../../navigation";
import ThemeToggle from "../../theme/ThemeToggle";
import { useTheme } from "../../theme/ThemeContext";
import { SITE } from "../../config";
import { Arrow } from "../../ui/kit";
import "./navbar.css";

const NAV = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Career", to: "/career" },
  { label: "Contact", to: "/contact" },
];

const pub = process.env.PUBLIC_URL || "";

function isActive(pathname, to) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

/**
 * Navigation uses the horizontal lockup (mark left of wordmark), no tagline,
 * with no crop or recolor and no plate. Fitted to the bar. Over the home hero
 * the bar is fully transparent; past the hero (and on inner pages) it becomes
 * a frosted surface. Tone follows the hero probe in light mode so links stay
 * readable.
 */
export function Navbar() {
  const { pathname } = useLocation();
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const menuBtn = useRef(null);
  const linksRef = useRef(null);
  const pillRef = useRef(null);
  const indRef = useRef(null);

  // Animated indicators: a two-tone rule under the active page, and a soft pill
  // that follows the pointer across the links and returns to the active one.
  const place = (marker, link) => {
    if (!marker) return;
    if (!link) {
      marker.style.opacity = "0";
      return;
    }
    marker.style.opacity = "1";
    marker.style.transform = `translateX(${link.offsetLeft}px)`;
    marker.style.width = `${link.offsetWidth}px`;
  };
  const activeLink = () => linksRef.current?.querySelector("a.is-active") || null;
  useEffect(() => {
    const sync = () => {
      place(indRef.current, activeLink());
      place(pillRef.current, null);
    };
    sync();
    // Fonts can change link widths after first paint.
    const t = window.setTimeout(sync, 400);
    document.fonts?.ready?.then(sync);
    window.addEventListener("resize", sync);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", sync);
    };
  }, [pathname]);
  const onLinkEnter = (e) => place(pillRef.current, e.currentTarget);
  const onLinksLeave = () => place(pillRef.current, null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      // Probe the top of the bar: only the home hero film should keep the nav
      // transparent. Once that section has scrolled away, the frosted bar returns.
      const probe = 48;
      let over = false;
      document.querySelectorAll('.hero[data-tone="dark"]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= probe && r.bottom >= probe) over = true;
      });
      setOverHero(over);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    const late = window.setTimeout(read, 250);
    const later = window.setTimeout(read, 900);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(late);
      window.clearTimeout(later);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onNav = (to) => (event) => {
    setOpen(false);
    if (isActive(pathname, to) && to === pathname) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const onHero = overHero && !open;
  const tone = theme === "dark" || onHero ? "dark" : "light";

  return (
    <>
      <header
        className={`nav${onHero ? " is-over-hero" : " is-solid"}${open ? " is-open" : ""}`}
        data-nav-tone={tone}
      >
        <div className="nav__inner wrap">
          <div className="nav__bar">
            <Link className="nav__brand" to="/" aria-label="AiMantra home" onClick={onNav("/")}>
              <span className="nav__brand-pill">
                <picture>
                  <source type="image/webp" srcSet={`${pub}/logo-horizontal.webp`} />
                  <img
                    src={`${pub}/logo-horizontal.png`}
                    alt="AiMantra"
                    className="nav__logo"
                    width="1037"
                    height="193"
                  />
                </picture>
              </span>
            </Link>

            <nav className="nav__links" aria-label="Main navigation" ref={linksRef} onMouseLeave={onLinksLeave}>
              <span className="nav__pill" ref={pillRef} aria-hidden="true" />
              <span className="nav__ind" ref={indRef} aria-hidden="true" />
              {NAV.map((item) => {
                const active = isActive(pathname, item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={active ? "is-active" : undefined}
                    aria-current={active ? "page" : undefined}
                    onClick={onNav(item.to)}
                    onMouseEnter={onLinkEnter}
                    onFocus={onLinkEnter}
                    onBlur={onLinksLeave}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="nav__end">
              <ThemeToggle className="nav__theme" />
              <Link className="nav__cta" to="/contact" onClick={onNav("/contact")}>
                <span>Get a free proposal</span>
                <Arrow size={15} />
              </Link>
              <button
                ref={menuBtn}
                type="button"
                className="nav__menu"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((v) => !v)}
              >
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`sheet tone-night${open ? " is-open" : ""}`} aria-hidden={!open} inert={open ? undefined : ""}>
        <nav className="sheet__links wrap" aria-label="Mobile navigation">
          {NAV.map((item, i) => {
            const active = isActive(pathname, item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={active ? "is-active" : undefined}
                aria-current={active ? "page" : undefined}
                onClick={onNav(item.to)}
                style={{ "--i": i }}
                tabIndex={open ? 0 : -1}
              >
                <small>{String(i + 1).padStart(2, "0")}</small>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="sheet__foot wrap">
          <Link className="btn btn--block" to="/contact" onClick={onNav("/contact")} tabIndex={open ? 0 : -1}>
            Get a free proposal <Arrow />
          </Link>
          <div className="sheet__meta">
            <a href={`mailto:${SITE.email}`} tabIndex={open ? 0 : -1}>{SITE.email}</a>
            <span className="sheet__theme">
              Theme <ThemeToggle />
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
