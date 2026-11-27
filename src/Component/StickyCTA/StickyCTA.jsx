import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "../../navigation";
import { MessageCircle, X, ArrowRight } from "lucide-react";

/**
 * StickyCTA
 * Small floating "Let's talk" button that appears once the user has
 * scrolled past the hero, so the ask is always one click away without
 * being on-screen from the very first second (which reads as pushy).
 * Hidden on /admin and /admin-login.
 */
export default function StickyCTA() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const hide =
    location.pathname === "/admin" ||
    location.pathname === "/admin-login" ||
    location.pathname === "/contact"; // already on the contact page

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (hide || dismissed) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[80] flex items-center gap-1.5"
          style={{ marginBottom: "env(safe-area-inset-bottom)" }}
        >
          <button
            onClick={() => setDismissed(true)}
            type="button"
            className="hidden sm:flex items-center justify-center w-7 h-7 rounded-full bg-white/95 border border-slate-200 text-slate-500 shadow-soft transition hover:text-slate-900 hover:border-slate-300"
            aria-label="Dismiss"
          >
            <X size={13} />
          </button>

          <button
            type="button"
            onClick={() => navigate("/contact")}
            className="group btn-gradient px-3 py-2 text-[13px]"
          >
            <MessageCircle size={14} />
            Let's talk
            <ArrowRight
              size={13}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
