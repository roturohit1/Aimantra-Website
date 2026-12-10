"use client";

import { useEffect, useState } from "react";
import { LogOut } from "lucide-react";
import { Link, useLocation, useNavigate } from "../../navigation";
import { fetchMe, logout } from "../../axios";
import { clearAuth, getToken, getUsername, isAdmin } from "../../utils/auth";
import { usePageMeta } from "../../ui/kit";
import "./portal.css";

const NAV = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/careers", label: "Careers" },
  { to: "/admin/applications", label: "Applications" },
  { to: "/admin/leads", label: "Leads" },
  { to: "/admin/projects", label: "Projects" },
  { to: "/admin/services", label: "Services" },
  { to: "/admin/site", label: "Site" },
  { to: "/admin/content", label: "Content" },
];

export default function AdminShell({ children, title, subtitle }) {
  usePageMeta(title ? `${title} · Admin` : "Admin");
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState(getUsername());

  useEffect(() => {
    let cancelled = false;
    async function gate() {
      if (!isAdmin() || !getToken()) {
        navigate("/admin-login", { replace: true });
        return;
      }
      try {
        const me = await fetchMe();
        if (!cancelled) {
          setUser(me.username);
          setReady(true);
        }
      } catch {
        clearAuth();
        if (!cancelled) navigate("/admin-login", { replace: true });
      }
    }
    gate();
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  const handleLogout = async () => {
    await logout();
    navigate("/admin-login");
  };

  if (!ready) {
    return (
      <main className="portal">
        <div className="wrap portal__main">
          <p className="portal__empty">Checking session…</p>
        </div>
      </main>
    );
  }

  return (
    <div className="portal">
      <header className="portal__bar">
        <div className="wrap portal__bar-in">
          <Link to="/" className="portal__brand" aria-label="AiMantra home">
            <picture>
              <source type="image/webp" srcSet={`${process.env.PUBLIC_URL}/logo-horizontal.webp`} />
              <img src={`${process.env.PUBLIC_URL}/logo-horizontal.png`} alt="" width="1037" height="193" />
            </picture>
          </Link>
          <nav className="portal__nav" aria-label="Admin">
            {NAV.map((item) => {
              const active = item.end ? pathname === item.to : pathname.startsWith(item.to);
              return (
                <Link key={item.to} to={item.to} className={active ? "is-active" : undefined}>
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="portal__user">
            <span>{user}</span>
            <button type="button" className="btn btn--ghost btn--sm" onClick={handleLogout}>
              <LogOut size={14} aria-hidden="true" /> Logout
            </button>
          </div>
        </div>
      </header>
      <main id="main" className="wrap portal__main">
        {title && <h1 className="portal__title">{title}</h1>}
        {subtitle && <p className="portal__sub">{subtitle}</p>}
        {children}
      </main>
    </div>
  );
}
