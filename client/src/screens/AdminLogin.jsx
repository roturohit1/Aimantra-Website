"use client";

import { useEffect, useState } from "react";
import { useNavigate } from "../navigation";
import { login } from "../axios";
import { isAdmin } from "../utils/auth";
import { usePageMeta } from "../ui/kit";
import "./pages.css";

export default function AdminLogin() {
  usePageMeta("Admin login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAdmin()) navigate("/admin", { replace: true });
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(username.trim(), password);
      navigate("/admin");
    } catch (err) {
      const detail =
        err.response?.data?.detail ||
        (err.message === "Network Error"
          ? "Cannot reach the API. Is the Django server running?"
          : "Invalid username or password.");
      setError(detail);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main id="main" className="alog tone-night grain" data-tone="dark">
      <div className="alog__card">
        <a
          href="/"
          className="alog__logo"
          onClick={(e) => {
            e.preventDefault();
            navigate("/");
          }}
        >
          <span className="logo-plate alog__plate">
            <picture>
              <source type="image/webp" srcSet={`${process.env.PUBLIC_URL}/logo-horizontal.webp`} />
              <img
                src={`${process.env.PUBLIC_URL}/logo-horizontal.png`}
                alt="AiMantra home"
                width="1037"
                height="193"
              />
            </picture>
          </span>
        </a>
        <h1 className="t-h3">Admin Login</h1>
        <p className="alog__sub">Sign in with your Django admin account to manage the site.</p>

        <form onSubmit={handleLogin} className="alog__form">
          <label className="field" htmlFor="admin-username">
            <span className="field__label">Username</span>
            <input
              id="admin-username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError("");
              }}
              autoFocus
              className="input"
              required
            />
          </label>
          <label className="field" htmlFor="admin-password">
            <span className="field__label">Password</span>
            <input
              id="admin-password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              autoComplete="current-password"
              aria-invalid={error ? "true" : undefined}
              aria-describedby={error ? "admin-password-error" : undefined}
              className="input"
              required
            />
          </label>

          {error && (
            <p id="admin-password-error" role="alert" className="form-error">
              {error}
            </p>
          )}

          <button type="submit" className="btn btn--brand btn--block" disabled={loading}>
            {loading ? "Signing in…" : "Login"}
          </button>
        </form>
      </div>
    </main>
  );
}
