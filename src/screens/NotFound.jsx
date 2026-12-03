"use client";

import { useNavigate } from "../navigation";
import { Home as HomeIcon, ArrowLeft } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <main className="am-not-found relative min-h-[80vh] flex items-center justify-center overflow-hidden px-6 py-24 text-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[120px]"
      />
      <div className="relative text-center max-w-lg animate-fade-in-up">
        <p className="eyebrow mb-6">Error 404</p>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-4">Page not found</h1>
        <p className="text-ink-muted text-lg leading-relaxed mb-10">
          The page you’re looking for doesn’t exist or has been moved.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button type="button" onClick={() => navigate("/")} className="btn-primary">
            <HomeIcon size={16} aria-hidden="true" /> Back to home
          </button>
          <button type="button" onClick={() => navigate(-1)} className="btn-secondary">
            <ArrowLeft size={16} aria-hidden="true" /> Go back
          </button>
        </div>
      </div>
    </main>
  );
}
