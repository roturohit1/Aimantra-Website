"use client";

import { useEffect, useRef, lazy, Suspense } from "react";
import { scrollToElement } from "./ui/observe";
import { startMotion } from "./ui/motion";
import { Routes, Route, useLocation as useRRLocation } from "react-router-dom";
import { Navbar } from "./Component/NavBar/Navbar";
import Footer from "./Component/Footer/footer";
import { ThemeProvider } from "./theme/ThemeContext";

const Landing      = lazy(() => import("./Component/Landing/Landing"));
const AboutPage    = lazy(() => import("./screens/About/AboutPage"));
const ServicesPage = lazy(() => import("./screens/Services/ServicesPage"));
const ProjectsPage = lazy(() => import("./screens/Projects/ProjectsPage"));
const ProjectDetail = lazy(() => import("./screens/Projects/ProjectDetail"));
const Career       = lazy(() => import("./Component/Career/Career"));
const Contact      = lazy(() => import("./screens/Contact/ContactPage"));
const AdminDashboard    = lazy(() => import("./screens/admin/AdminDashboard"));
const AdminCareers      = lazy(() => import("./screens/admin/AdminCareers"));
const AdminApplications = lazy(() => import("./screens/admin/AdminApplications"));
const AdminLeads        = lazy(() => import("./screens/admin/AdminLeads"));
const AdminProjects     = lazy(() => import("./screens/admin/AdminProjects"));
const AdminServices     = lazy(() => import("./screens/admin/AdminServices"));
const AdminSite         = lazy(() => import("./screens/admin/AdminSite"));
const AdminContent      = lazy(() => import("./screens/admin/AdminContent"));
const AdminLogin        = lazy(() => import("./screens/AdminLogin"));
const NotFound          = lazy(() => import("./screens/NotFound"));
const Legal             = lazy(() => import("./screens/Legal"));

function ScrollToTop() {
  const { pathname, hash } = useRRLocation();
  const lastPath = useRef(pathname);
  useEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    if (hash) {
      // Lazy routes paint a moment later, so look for the target for up to ~2s.
      let tries = 0;
      let timer = 0;
      let undo = () => {};
      const seek = () => {
        let el = null;
        try {
          el = document.querySelector(decodeURIComponent(hash));
        } catch (e) {
          el = null;
        }
        if (el) {
          undo = scrollToElement(el, samePage);
        } else if (tries++ < 25) {
          timer = window.setTimeout(seek, 80);
        }
      };
      timer = window.setTimeout(seek, 60);
      return () => {
        window.clearTimeout(timer);
        undo();
      };
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    return undefined;
  }, [pathname, hash]);
  return null;
}

function Shell() {
  const { pathname } = useRRLocation();
  const hideLayout = pathname.startsWith("/admin");
  useEffect(() => startMotion(), []);
  // Each page, including every project detail page, gets its own entrance.
  const routeKey = pathname;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="site">
        <ScrollToTop />
        {!hideLayout && <Navbar />}
        <Suspense fallback={<div className="route-loading" aria-hidden="true" />}>
          <div className="route-fx" key={routeKey}>
          <Routes>
            <Route path="/"             element={<Landing />} />
            <Route path="/about"        element={<AboutPage />} />
            <Route path="/services"     element={<ServicesPage />} />
            <Route path="/projects"     element={<ProjectsPage />} />
            <Route path="/projects/hrms" element={<ProjectDetail id="hrms" />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/career"       element={<Career />} />
            <Route path="/contact"      element={<Contact />} />
            <Route path="/privacy"      element={<Legal kind="privacy" />} />
            <Route path="/terms"        element={<Legal kind="terms" />} />
            <Route path="/cookies"      element={<Legal kind="cookies" />} />
            <Route path="/admin-login"       element={<AdminLogin />} />
            <Route path="/admin"             element={<AdminDashboard />} />
            <Route path="/admin/careers"     element={<AdminCareers />} />
            <Route path="/admin/applications" element={<AdminApplications />} />
            <Route path="/admin/leads"       element={<AdminLeads />} />
            <Route path="/admin/projects"    element={<AdminProjects />} />
            <Route path="/admin/services"    element={<AdminServices />} />
            <Route path="/admin/site"        element={<AdminSite />} />
            <Route path="/admin/content"     element={<AdminContent />} />
            <Route path="*"                  element={<NotFound />} />
          </Routes>
          </div>
        </Suspense>
        {!hideLayout && <Footer />}
      </div>
    </>
  );
}

export function Providers({ children }) {
  return (
    <ThemeProvider>
      <Shell />
    </ThemeProvider>
  );
}
