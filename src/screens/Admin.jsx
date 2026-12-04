"use client";

import { useEffect } from "react";
import { LogOut } from "lucide-react";
import { useNavigate } from "../navigation";
import { isAdmin as checkAdmin, logoutAdmin } from "../utils/auth";
import { Arrow, usePageMeta } from "../ui/kit";
import "./pages.css";

const CARDS = [
  { title: "Manage Careers", text: "Post new job openings and review applications.", action: "Open Careers", to: "/career" },
  { title: "Manage Projects", text: "Update project portfolio.", soon: true },
  { title: "Website Content", text: "Edit homepage and contact details.", soon: true },
];

export default function Admin() {
  usePageMeta("Admin");
  const navigate = useNavigate();

  useEffect(() => {
    if (!checkAdmin()) {
      navigate("/admin-login", { replace: true });
    }
  }, [navigate]);

  const handleLogout = () => {
    logoutAdmin();
    navigate("/");
  };

  return (
    <main id="main" className="admin">
      <header className="admin__bar">
        <div className="wrap admin__bar-in">
          <a href="/" className="admin__brand" onClick={(e) => { e.preventDefault(); navigate("/"); }}>
            <span className="logo-plate admin__brand-pill">
              <picture>
                <source type="image/webp" srcSet={`${process.env.PUBLIC_URL}/logo-horizontal.webp`} />
                <img src={`${process.env.PUBLIC_URL}/logo-horizontal.png`} alt="AiMantra" width="1037" height="193" />
              </picture>
            </span>
          </a>
          <button type="button" onClick={handleLogout} className="btn btn--ghost btn--sm">
            <LogOut size={15} aria-hidden="true" /> Logout
          </button>
        </div>
      </header>
      <section className="wrap admin__head">
        <p className="eyebrow">Admin</p>
        <h1 className="t-h1">Admin Dashboard</h1>
        <p className="t-lead">AI Mantra Administration Panel</p>
      </section>
      <section className="wrap admin__grid" aria-label="Admin tools">
        {CARDS.map((c, i) => (
          <article key={c.title} className={`admin__card${c.soon ? " is-soon" : " card-fx"}`}>
            <span className="admin__n">{String(i + 1).padStart(2, "0")}</span>
            <h2>{c.title}</h2>
            <p>{c.text}</p>
            {c.soon ? (
              <button type="button" disabled className="btn btn--ghost btn--sm">
                Coming Soon
              </button>
            ) : (
              <button type="button" onClick={() => navigate(c.to)} className="btn btn--brand btn--sm">
                {c.action} <Arrow />
              </button>
            )}
          </article>
        ))}
      </section>
    </main>
  );
}
