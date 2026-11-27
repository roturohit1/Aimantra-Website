"use client";

import { useEffect } from "react";
import { useNavigate } from "../navigation";
import { isAdmin as checkAdmin, logoutAdmin } from "../utils/auth";

export default function Admin() {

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

  const cardClass = "card card-hover p-7 sm:p-8 flex flex-col";

  return (
    <div className="min-h-screen bg-surface text-ink animate-fade-in-up">

      {/* Header */}
      <div className="border-b border-surface-line bg-white">
        <div className="max-w-6xl mx-auto px-6 py-14 sm:py-16 text-center">
          <p className="eyebrow mb-5">Admin</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
            Admin Dashboard
          </h1>
          <p className="text-ink-muted">
            AI Mantra Administration Panel
          </p>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto px-6 py-14 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          <div className={cardClass}>
            <h2 className="text-xl font-semibold mb-2">
              Manage Careers
            </h2>
            <p className="text-ink-muted mb-6 flex-1">
              Post new job openings and review applications.
            </p>
            <button
              type="button"
              onClick={() => navigate("/career")}
              className="btn-primary self-start"
            >
              Open Careers
            </button>
          </div>

          <div className={cardClass}>
            <h2 className="text-xl font-semibold mb-2">
              Manage Projects
            </h2>
            <p className="text-ink-muted mb-6 flex-1">
              Update project portfolio.
            </p>
            <button type="button" disabled className="btn-secondary self-start">
              Coming Soon
            </button>
          </div>

          <div className={cardClass}>
            <h2 className="text-xl font-semibold mb-2">
              Website Content
            </h2>
            <p className="text-ink-muted mb-6 flex-1">
              Edit homepage and contact details.
            </p>
            <button type="button" disabled className="btn-secondary self-start">
              Coming Soon
            </button>
          </div>

        </div>

        {/* Logout */}
        <div className="text-center mt-14">
          <button
            type="button"
            onClick={handleLogout}
            className="btn-secondary"
          >
            Logout
          </button>
        </div>

      </div>
    </div>
  );
}
