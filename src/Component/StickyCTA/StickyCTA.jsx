import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Link, useLocation } from "../../navigation";
import { Arrow } from "../../ui/kit";
import "./sticky-cta.css";

/**
 * A quiet "start a project" capsule that appears once the visitor has read
 * past the first screen, and steps aside near the footer. Dismissible.
 * Hidden on /contact and the admin pages.
 */
export default function StickyCTA() {
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const hidden = pathname === "/contact" || pathname === "/admin" || pathname === "/admin-login";

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const past = window.scrollY > window.innerHeight * 0.8;
      const footer = document.querySelector(".footer");
      const nearEnd = footer ? footer.getBoundingClientRect().top < window.innerHeight - 40 : false;
      setShow(past && !nearEnd);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  if (hidden || dismissed) return null;

  return (
    <div className={`scta${show ? " is-shown" : ""}`} aria-hidden={!show}>
      <Link className="scta__go" to="/contact" tabIndex={show ? 0 : -1}>
        <span className="scta__dot" aria-hidden="true" />
        Let's talk about your project
        <Arrow size={15} />
      </Link>
      <button type="button" className="scta__x" onClick={() => setDismissed(true)} aria-label="Dismiss" tabIndex={show ? 0 : -1}>
        <X size={14} />
      </button>
    </div>
  );
}
