"use client";

import { useNavigate } from "../navigation";
import { Home as HomeIcon, ArrowLeft } from "lucide-react";
import { usePageMeta } from "../ui/kit";
import { pub } from "../ui/Media";
import "./pages.css";

export default function NotFound() {
  usePageMeta("Page not found");
  const navigate = useNavigate();
  return (
    <main id="main" className="nf tone-night grain" data-tone="dark">
      <div className="wrap nf__grid">
        <div className="nf__text">
          <p className="eyebrow">Error 404</p>
          <h1 className="t-h1">Page not found</h1>
          <p className="t-lead">The page you’re looking for doesn’t exist or has been moved.</p>
          <div className="nf__cta">
            <button type="button" onClick={() => navigate("/")} className="btn btn--brand">
              <HomeIcon size={16} aria-hidden="true" /> Back to home
            </button>
            <button type="button" onClick={() => navigate(-1)} className="btn btn--ghost">
              <ArrowLeft size={16} aria-hidden="true" /> Go back
            </button>
          </div>
        </div>
        <div className="nf__frame" aria-hidden="true">
          <div className="frame">
            <div className="frame__bar">
              <span className="frame__dots">
                <i />
                <i />
                <i />
              </span>
              <span className="frame__url">aimantra.co/404</span>
            </div>
            <div className="nf__screen">
              <span>404</span>
              <span className="logo-plate logo-plate--always nf__mark">
                <img src={pub("/logo-mark.png")} alt="" width="218" height="218" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
