"use client";

import { useState } from "react";
import { useNavigate } from "../navigation";
import { ADMIN_PASSWORD } from "../config";
import { loginAdmin } from "../utils/auth";

export default function AdminLogin() {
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
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-surface px-5 animate-fade-in-up">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-brand/10 blur-[120px]"
      />

      <div className="card relative w-full max-w-md p-8 sm:p-10 shadow-card">
        <img
          src={`${process.env.PUBLIC_URL}/logo-mark.png`}
          alt=""
          className="mx-auto mb-5 h-10 w-auto"
        />
        <h2 className="text-3xl font-bold tracking-tight text-ink text-center mb-2">
          Admin Login
        </h2>
        <p className="text-sm text-ink-subtle text-center mb-8">
          Restricted area. Enter the admin password to continue.
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label htmlFor="admin-password" className="field-label">Password</label>
            <input
              id="admin-password"
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              autoFocus
              autoComplete="current-password"
              aria-invalid={error ? "true" : undefined}
              aria-describedby={error ? "admin-password-error" : undefined}
              className={`field ${error ? "border-red-400 focus:border-red-500 focus:ring-red-500/15" : ""}`}
              required
            />
          </div>

          {error && (
            <p id="admin-password-error" role="alert" className="text-sm text-red-600 -mt-2">{error}</p>
          )}

          <button type="submit" className="btn-primary w-full rounded-xl py-3.5">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
