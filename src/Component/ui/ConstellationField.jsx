import { useEffect, useRef } from "react";

export default function ConstellationField({ progress = 0, dim = 1 }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const progressRef = useRef(progress);
  const dimRef = useRef(dim);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    dimRef.current = dim;
  }, [dim]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return; // canvas unavailable (e.g. restricted browser): skip the effect, don't crash
    let width, height, dpr;

    const COLORS = ["#EF202B", "#ED202B", "#0876BD", "#087FD2", "#0876BD"];

    const buildParticles = () => {
      const count = Math.min(120, Math.round((width * height) / 16000));
      const cols = Math.ceil(Math.sqrt(count * (width / height)));
      const rows = Math.ceil(count / cols);
      const cellW = width / cols;
      const cellH = height / rows;

      const particles = [];
      let i = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (i >= count) break;
          const gridX = c * cellW + cellW / 2;
          const gridY = r * cellH + cellH / 2;
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            gridX,
            gridY,
            vx: (Math.random() - 0.5) * 0.25,
            vy: (Math.random() - 0.5) * 0.25,
            r: 1 + Math.random() * 1.6,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            twinklePhase: Math.random() * Math.PI * 2,
          });
          i++;
        }
      }
      particlesRef.current = particles;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMouseLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 };
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    canvas.addEventListener("mouseleave", onMouseLeave);

    let t = 0;
    const LINK_DIST = 130;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const draw = () => {
      t += 1;
      const p = progressRef.current;
      const d = dimRef.current;
      ctx.clearRect(0, 0, width, height);

      const particles = particlesRef.current;

      // update positions: free drift blended toward grid target as p increases
      for (const pt of particles) {
        if (!prefersReduced) {
          pt.x += pt.vx * (1 - p * 0.85);
          pt.y += pt.vy * (1 - p * 0.85);
          if (pt.x < 0 || pt.x > width) pt.vx *= -1;
          if (pt.y < 0 || pt.y > height) pt.vy *= -1;
        }
        // ease toward grid position
        pt.drawX = pt.x + (pt.gridX - pt.x) * p;
        pt.drawY = pt.y + (pt.gridY - pt.y) * p;

        // gentle mouse repulsion (only pre-expansion, subtle)
        const mdx = pt.drawX - mouseRef.current.x;
        const mdy = pt.drawY - mouseRef.current.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 90) {
          const force = (1 - mdist / 90) * 14;
          pt.drawX += (mdx / (mdist || 1)) * force;
          pt.drawY += (mdy / (mdist || 1)) * force;
        }
      }

      // connecting lines
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.drawX - b.drawX;
          const dy = a.drawY - b.drawY;
          const dist = Math.hypot(dx, dy);
          const maxDist = LINK_DIST * (0.6 + p * 0.6);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (0.16 + p * 0.14) * d;
            ctx.strokeStyle = `rgba(14,107,168,${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.drawX, a.drawY);
            ctx.lineTo(b.drawX, b.drawY);
            ctx.stroke();
          }
        }
      }

      // particles
      for (const pt of particles) {
        const twinkle = prefersReduced
          ? 1
          : 0.55 + 0.45 * Math.sin(t * 0.02 + pt.twinklePhase);
        ctx.beginPath();
        ctx.arc(pt.drawX, pt.drawY, pt.r + p * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = twinkle * d * (0.55 + p * 0.45);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: "block" }}
      aria-hidden="true"
    />
  );
}