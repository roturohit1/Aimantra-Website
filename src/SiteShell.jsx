"use client";

import { useEffect, lazy, Suspense } from "react";
import { Routes, Route, useLocation as useRRLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./Component/NavBar/Navbar";
import Footer from "./Component/Footer/footer";
import StickyCTA from "./Component/StickyCTA/StickyCTA";
import PremiumBackground from "./Component/Background/PremiumBackground";
import PageMotion from "./Component/Animations/PageMotion";
import { ThemeProvider } from "./theme/ThemeContext";

const Landing      = lazy(() => import("./Component/Landing/Landing"));
const AboutPage    = lazy(() => import("./screens/About/AboutPage"));
const ServicesPage = lazy(() => import("./screens/Services/ServicesPage"));
const ProjectsPage = lazy(() => import("./Component/Projects/Projects").then(m => ({ default: () => <m.default livePreview /> })));
const Career       = lazy(() => import("./Component/Career/Career"));
const Contact      = lazy(() => import("./Component/Contact/Contact"));
const Admin        = lazy(() => import("./screens/Admin"));
const AdminLogin   = lazy(() => import("./screens/AdminLogin"));
const NotFound     = lazy(() => import("./screens/NotFound"));
const Legal        = lazy(() => import("./screens/Legal"));
const HRMSPage     = lazy(() => import("./Component/Projects/HRMS/hrms"));

function ScrollToTop() {
  const { pathname } = useRRLocation();
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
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

function Shell() {
  const { pathname } = useRRLocation();
  const hideLayout = pathname === "/admin" || pathname === "/admin-login";

  return (
    <>
      <PremiumBackground />
      <div className={`relative z-[1] min-h-screen${pathname === "/" ? " am-home" : ""}${!hideLayout && pathname !== "/" ? " site-offset" : ""}`}>
        <ScrollToTop />
        <PageMotion />
        {!hideLayout && <Navbar />}
        <Suspense fallback={null}>
          <Routes>
            <Route path="/"             element={<Landing />} />
            <Route path="/about"        element={<AboutPage />} />
            <Route path="/services"     element={<ServicesPage />} />
            <Route path="/projects"     element={<ProjectsPage />} />
            <Route path="/projects/hrms" element={<HRMSPage />} />
            <Route path="/projects/:id" element={<ProjectsPage />} />
            <Route path="/career"       element={<Career />} />
            <Route path="/contact"      element={<Contact />} />
            <Route path="/privacy"      element={<Legal kind="privacy" />} />
            <Route path="/terms"        element={<Legal kind="terms" />} />
            <Route path="/cookies"      element={<Legal kind="cookies" />} />
            <Route path="/admin-login"  element={<AdminLogin />} />
            <Route path="/admin"        element={<Admin />} />
            <Route path="*"             element={<NotFound />} />
          </Routes>
        </Suspense>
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
        <Shell />
      </MotionConfig>
    </ThemeProvider>
  );
}
