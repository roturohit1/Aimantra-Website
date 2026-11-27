"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./Component/NavBar/Navbar";
import Footer from "./Component/Footer/footer";
import StickyCTA from "./Component/StickyCTA/StickyCTA";
import GlobalBackgroundVideo from "./Component/Background/GlobalBackgroundVideo";
import PageMotion from "./Component/Animations/PageMotion";
import { ThemeProvider } from "./theme/ThemeContext";
import { useLocation } from "./navigation";
import { clearInstant, useInstantRoute } from "./instant-route";
import Landing from "./Component/Landing/Landing";
import AboutPage from "./screens/About/AboutPage";
import ServicesPage from "./screens/Services/ServicesPage";
import Projects from "./Component/Projects/Projects";

function ProjectsPage() {
  return <Projects livePreview />;
}
import Career from "./Component/Career/Career";
import Contact from "./Component/Contact/Contact";

const PAGES = {
  "/": Landing,
  "/about": AboutPage,
  "/services": ServicesPage,
  "/projects": ProjectsPage,
  "/career": Career,
  "/contact": Contact,
};

function ScrollToHash() {
  const { pathname } = useLocation();
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const timer = window.setTimeout(
          () => el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }),
          80
        );
        return () => window.clearTimeout(timer);
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
    return undefined;
  }, [pathname]);
  return null;
}

function Shell({ children }) {
  const { pathname } = useLocation();
  const { pending, active } = useInstantRoute();
  const shown = pending && PAGES[pending] ? pending : pathname;
  const Page = active ? PAGES[shown] : null;
  const hideLayout = shown === "/admin" || shown === "/admin-login";

  useEffect(() => {
    if (pending && pathname === pending) clearInstant();
  }, [pathname, pending]);

  return (
    <>
      <GlobalBackgroundVideo />
      <div className={`relative z-[1] min-h-screen ${!hideLayout && shown !== "/" ? "site-offset" : ""}`}>
        <ScrollToHash />
        <PageMotion />
        {!hideLayout && <Navbar />}
        {Page ? <Page /> : children}
        {!hideLayout && <Footer />}
        <StickyCTA />
      </div>
    </>
  );
}

export function Providers({ children }) {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <Shell>{children}</Shell>
      </MotionConfig>
    </ThemeProvider>
  );
}
