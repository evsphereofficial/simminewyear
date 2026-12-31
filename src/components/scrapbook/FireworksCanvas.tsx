"use client";

import { useEffect, useRef } from "react";
import { useScrapbook } from "./ScrapbookContext";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  trail: Array<{ x: number; y: number }>;
}

interface Rocket {
  x: number;
  y: number;
  vy: number;
  vx: number;
  targetY: number;
  color: string;
}

const FIREWORK_COLORS = [
  "#f0c966", // Golden
  "#ff6b8b", // Pink
  "#d01a2e", // Ruby
  "#c69cf4", // Amethyst
  "#a8d5a2", // Sage
  "#fff4e0", // Moon Silver
];

export function FireworksCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { scene, reducedMotion, fireworkTrigger } = useScrapbook();
  const burstRef = useRef<(x?: number, y?: number) => void>(() => {});

  const isCelebrationScene = scene === "cover" || scene === "finale";

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const particles: Particle[] = [];
    const rockets: Rocket[] = [];

    const explode = (cx: number, cy: number, color: string) => {
      const count = 42 + Math.floor(Math.random() * 28);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 1.4 + Math.random() * 4.4;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.012,
          color,
          size: 1.4 + Math.random() * 1.8,
          trail: [],
        });
      }
    };

    const launch = (x?: number, y?: number) => {
      const color =
        FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      if (x !== undefined && y !== undefined) {
        explode(x, y, color);
        return;
      }
      rockets.push({
        x: width * (0.15 + Math.random() * 0.7),
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(7.5 + Math.random() * 3.5),
        targetY: height * (0.15 + Math.random() * 0.35),
        color,
      });
    };

    burstRef.current = launch;

    let rafId = 0;
    let frameCount = 0;

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      frameCount++;

      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      // Ambient automatic fireworks on Cover & Finale
      if (isCelebrationScene && frameCount % 55 === 0 && rockets.length < 4) {
        launch();
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.08;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.5) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 5) p.trail.shift();

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.045;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (const t of p.trail) ctx.lineTo(t.x, t.y);
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = p.alpha * 0.45;
          ctx.lineWidth = p.size * 0.8;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    tick();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [isCelebrationScene, reducedMotion]);

  useEffect(() => {
    if (fireworkTrigger > 0 && !reducedMotion) {
      burstRef.current();
      setTimeout(() => burstRef.current(), 180);
      setTimeout(() => burstRef.current(), 360);
    }
  }, [fireworkTrigger, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}
