'use client';

import { useEffect, useState, useRef } from 'react';
import ConstellationField from './ConstellationField';

const ScrollExpandMedia = ({ children }) => {
  const [progress, setProgress] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const progressRef = useRef(0);
  const animFrameRef = useRef(null);

  useEffect(() => {
    const handleWheel = (e) => {
      if (!expanded) {
        e.preventDefault();

        let newProgress = progressRef.current + e.deltaY * 0.002;
        newProgress = Math.max(0, Math.min(1, newProgress));
        progressRef.current = newProgress;

        if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = requestAnimationFrame(() => {
          setProgress(newProgress);
          if (newProgress >= 1) {
            setExpanded(true);
          }
        });
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', handleWheel);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [expanded]);

  // Smoother cubic ease
  const ease = progress < 0.5
    ? 4 * progress * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 3) / 2;

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;

  const width  = 420 + ease * (vw - 420);
  const height = 260 + ease * (vh - 260);
  const borderRadius = 24 - ease * 24;

  // Opacity of the scroll hint fades out as we scroll
  const hintOpacity = Math.max(0, 1 - progress * 6);

  return (
    <section className="relative h-screen bg-[#F7F8FB] overflow-hidden">

      {/* ── SIGNATURE MOTION BACKGROUND (constellation → grid) ── */}
      <div
        className="absolute inset-0 z-0"
        style={{
          transform: `scale(${1 + ease * 0.08})`,
          opacity: expanded ? 0.25 : 1,
          transition: 'opacity 0.9s ease',
        }}
      >
        <ConstellationField progress={ease} dim={1} />
        {/* Layered overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-[#F7F8FB]/50 to-[#F7F8FB]" />
        <div className="absolute inset-0 bg-[#0E6BA8]/10 mix-blend-screen" />
      </div>

      {/* ── AMBIENT GLOW ORBS (background atmosphere) ── */}
      {!expanded && (
        <>
          <div
            className="absolute z-[1] rounded-full pointer-events-none"
            style={{
              width: 500,
              height: 500,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              background: 'radial-gradient(circle, rgba(14,107,168,0.18) 0%, transparent 70%)',
              opacity: 1 - ease * 0.5,
              filter: 'blur(40px)',
            }}
          />
          <div
            className="absolute z-[1] rounded-full pointer-events-none"
            style={{
              width: 300,
              height: 300,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              background: 'radial-gradient(circle, rgba(239,17,17,0.10) 0%, transparent 70%)',
              opacity: 1 - ease * 0.5,
              filter: 'blur(60px)',
            }}
          />
        </>
      )}

      {/* ── STICKY CONTAINER ── */}
      <div className="sticky top-0 h-screen flex items-center justify-center">

        {/* ── EXPANDING FRAME ── */}
        <div
          className="relative z-10 overflow-hidden shadow-2xl"
          style={{
            width,
            height,
            borderRadius,
            border: `1px solid rgba(15,23,42,${0.08 - ease * 0.08})`,
            boxShadow: `
              0 0 0 1px rgba(14,107,168,${0.12 - ease * 0.12}),
              0 24px 60px rgba(15,23,42,0.08)
            `,
            background: `rgba(247,248,251,${0.96 - ease * 0.2})`,
            transition: 'box-shadow 0.3s ease',
          }}
        >
          <div
            className="w-full h-full"
            style={{
              opacity: expanded ? 1 : Math.max(0, ease * 1.5 - 0.3),
              transform: expanded ? 'scale(1)' : `scale(${0.97 + ease * 0.03})`,
              transition: 'opacity 0.5s ease, transform 0.5s ease',
            }}
          >
            {children({ expanded })}
          </div>
        </div>

        {/* ── LOGO SPLIT OPENER ── */}
        {!expanded && (
          <div
            className="absolute z-20 flex items-center justify-center pointer-events-none"
            style={{ opacity: 1 - ease * 1.4 }}
          >
            {/* Glow halo behind logo */}
            <div
              className="absolute rounded-full"
              style={{
                width: 280 + ease * 100,
                height: 180 + ease * 60,
                background: 'radial-gradient(ellipse, rgba(14,107,168,0.25) 0%, transparent 70%)',
                filter: 'blur(30px)',
                transform: `scale(${1 + ease * 0.3})`,
              }}
            />

            {/* Logo image — slides left */}
            <img
              src={`${process.env.PUBLIC_URL}/logo-mark.png`}
              alt="AiMantra logo"
              className="relative drop-shadow-2xl"
              style={{
                width: 'clamp(100px, 14vw, 180px)',
                transform: `translateX(-${ease * 280}px) scale(${1 + ease * 0.4})`,
                filter: `drop-shadow(0 0 ${12 + ease * 20}px rgba(14,107,168,0.6))`,
              }}
            />

            {/* Text image — slides right */}
            <img
              src={`${process.env.PUBLIC_URL}/logo-wordmark.png`}
              alt="AiMantra"
              className="relative ml-3 drop-shadow-2xl"
              style={{
                width: 'clamp(180px, 24vw, 340px)',
                transform: `translateX(${ease * 280}px) scale(${1 + ease * 0.4})`,
                filter: `drop-shadow(0 0 ${8 + ease * 16}px rgba(239,17,17,0.4))`,
              }}
            />
          </div>
        )}

        {/* ── SCROLL HINT ── */}
        {!expanded && (
          <div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 pointer-events-none"
            style={{ opacity: hintOpacity }}
          >
            <span
              className="text-xs tracking-[0.25em] uppercase"
              style={{ color: '#64748b', fontFamily: 'monospace' }}
            >
              Scroll to enter
            </span>
            <div className="flex flex-col items-center gap-1">
              {[0, 1, 2].map(i => (
                <div
                  key={i}
                  className="w-px bg-gradient-to-b from-[#0E6BA8] to-transparent"
                  style={{
                    height: 18,
                    opacity: 0,
                    animation: `scrollDot 1.5s ease-in-out ${i * 0.3}s infinite`,
                  }}
                />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* ── PROGRESS BAR (thin line at top) ── */}
      {!expanded && (
        <div className="fixed top-0 left-0 z-50 h-[2px] bg-gradient-to-r from-[#EF202B] via-[#0876BD] to-[#EF202B] pointer-events-none"
          style={{ width: `${progress * 100}%`, transition: 'width 0.1s linear' }}
        />
      )}

      <style>{`
        @keyframes scrollDot {
          0%   { opacity: 0; transform: translateY(-4px); }
          50%  { opacity: 0.8; }
          100% { opacity: 0; transform: translateY(4px); }
        }
      `}</style>
    </section>
  );
};

export default ScrollExpandMedia;