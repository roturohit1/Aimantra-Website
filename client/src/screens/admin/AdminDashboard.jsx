"use client";

import { useEffect, useState } from "react";
import { Link } from "../../navigation";
import { fetchDashboard } from "../../axios";
import AdminShell from "./AdminShell";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboard()
      .then(setStats)
      .catch((err) => setError(err.message || "Failed to load dashboard"));
  }, []);

  const cards = stats
    ? [
        { label: "Active careers", value: stats.careers_active, to: "/admin/careers" },
        { label: "All careers", value: stats.careers, to: "/admin/careers" },
        { label: "Applications", value: stats.applications, to: "/admin/applications" },
        { label: "Contact leads", value: stats.leads, to: "/admin/leads" },
        { label: "Projects", value: stats.projects, to: "/admin/projects" },
        { label: "Services", value: stats.services, to: "/admin/services" },
      ]
    : [];

  return (
    <AdminShell title="Admin portal" subtitle="Edit careers, applications, leads and website content.">
      {error && <p className="portal__msg portal__msg--err">{error}</p>}
      <div className="portal__stats">
        {cards.map((c) => (
          <Link key={c.label} to={c.to} className="portal__stat">
            <b>{c.value}</b>
            <span>{c.label}</span>
          </Link>
        ))}
      </div>
      {!stats && !error && <p className="portal__empty">Loading…</p>}
    </AdminShell>
  );
}
