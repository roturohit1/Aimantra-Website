import "./PageSkeleton.css";

function Bone({ className = "" }) {
  return <span className={`am-skel-bone ${className}`.trim()} aria-hidden="true" />;
}

export default function PageSkeleton({ variant = "page" } = {}) {
  if (variant === "cards") {
    return (
      <div className="am-skel am-skel-cards" aria-busy="true" aria-live="polite" aria-label="Loading">
        {[0, 1, 2].map((n) => (
          <div key={n} className="am-skel-card am-skel-card-job">
            <Bone className="am-skel-line am-skel-w-40" />
            <Bone className="am-skel-title am-skel-w-70" />
            <Bone className="am-skel-line am-skel-w-80" />
            <Bone className="am-skel-line am-skel-w-55" />
            <div className="am-skel-actions">
              <Bone className="am-skel-btn" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <main className="am-skel am-skel-page" aria-busy="true" aria-live="polite" aria-label="Loading page">
      <div className="am-skel-wrap">
        <div className="am-skel-hero">
          <Bone className="am-skel-eyebrow" />
          <Bone className="am-skel-title am-skel-w-70" />
          <Bone className="am-skel-title am-skel-w-45" />
          <Bone className="am-skel-lead am-skel-w-60" />
          <div className="am-skel-actions">
            <Bone className="am-skel-btn" />
            <Bone className="am-skel-link" />
          </div>
        </div>

        <div className="am-skel-grid">
          {[0, 1, 2].map((n) => (
            <div key={n} className="am-skel-card">
              <Bone className="am-skel-card-media" />
              <Bone className="am-skel-line am-skel-w-40" />
              <Bone className="am-skel-line am-skel-w-80" />
              <Bone className="am-skel-line am-skel-w-65" />
            </div>
          ))}
        </div>

        <div className="am-skel-band">
          <Bone className="am-skel-title am-skel-w-50" />
          <Bone className="am-skel-lead am-skel-w-70" />
          <div className="am-skel-rows">
            {[0, 1, 2, 3].map((n) => (
              <Bone key={n} className="am-skel-row" />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
