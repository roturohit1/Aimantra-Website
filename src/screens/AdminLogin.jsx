"use client";

import { useState } from "react";
import { useNavigate } from "../navigation";
import { ADMIN_PASSWORD } from "../config";
import { loginAdmin } from "../utils/auth";
import { usePageMeta } from "../ui/kit";
import "./pages.css";

export default function AdminLogin() {
  usePageMeta("Admin login");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (password === ADMIN_PASSWORD) {
      loginAdmin();
      navigate("/admin");
    } else {
      setError("Invalid password. Please try again.");
    }
  };

  return (
    <main id="main" className="alog tone-night grain" data-tone="dark">
      <div className="alog__card">
        <a href="/" className="alog__logo" onClick={(e) => { e.preventDefault(); navigate("/"); }}>
          <span className="logo-plate alog__plate">
            <picture>
              <source type="image/webp" srcSet={`${process.env.PUBLIC_URL}/logo-horizontal.webp`} />
              <img src={`${process.env.PUBLIC_URL}/logo-horizontal.png`} alt="AiMantra home" width="1037" height="193" />
            </picture>
          </span>
        </a>
        <h1 className="t-h3">Admin Login</h1>
        <p className="alog__sub">Restricted area. Enter the admin password to continue.</p>

        <form onSubmit={handleLogin} className="alog__form">
          <label className="field" htmlFor="admin-password">
            <span className="field__label">Password</span>
            <input
              id="admin-password"
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              autoFocus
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

          <button type="submit" className="btn btn--brand btn--block">
            Login
          </button>
        </form>
      </div>
    </main>
  );
}
