import { useEffect, useRef } from "react";

type Spark = { x: number; y: number; px: number; py: number; vx: number; vy: number; life: number; max: number; color: string; size: number };
type Rocket = { x: number; y: number; px: number; py: number; vy: number; ty: number; color: string };

// Gold, cream and deep reds only, so the sky stays inside the gift's palette.
const COLORS = ["#f3d58e", "#d6aa5c", "#fff1d0", "#e0475c", "#b3162e", "#ffb9a0"];
const pick = () => COLORS[Math.floor(Math.random() * COLORS.length)] ?? "#f3d58e";

/** Slow, large fireworks drawn on a canvas behind the scene. `rate` is bursts per second, roughly. */
export function Fireworks({ rate = 0.7, reach = 0.5 }: { rate?: number; reach?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const sparks: Spark[] = [];
    const rockets: Rocket[] = [];
    let next = 0.4;
    let last = performance.now();
    let raf = 0;

    const burst = (x: number, y: number, color: string) => {
      const second = Math.random() > 0.55 ? pick() : color;
      const count = Math.min(110, 60 + Math.round(w / 12));
      const power = Math.min(w, h) * (0.2 + Math.random() * 0.12);
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.2;
        const speed = power * (0.55 + Math.random() * 0.6);
        const max = 1.5 + Math.random() * 1.1;
        sparks.push({ x, y, px: x, py: y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: max, max, color: i % 3 === 0 ? second : color, size: 1 + Math.random() * 1.4 });
      }
    };

    const frame = (ts: number) => {
      const dt = Math.min(0.05, (ts - last) / 1000);
      last = ts;
      // Fade what is already drawn so every spark leaves a short trail, without painting over the sky behind.
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.14)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      next -= dt;
      if (next <= 0 && sparks.length < 520) {
        next = (0.6 + Math.random() * 1.2) / (calm ? rate / 3 : rate);
        const x = w * (0.12 + Math.random() * 0.76);
        rockets.push({ x, y: h + 10, px: x, py: h + 10, vy: -h * (0.75 + Math.random() * 0.25), ty: h * (0.08 + Math.random() * (reach - 0.08)), color: pick() });
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        if (!r) continue;
        r.py = r.y;
        r.y += r.vy * dt;
        ctx.strokeStyle = r.color;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(r.px, r.py);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();
        if (r.y <= r.ty) {
          burst(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      const drag = Math.pow(0.16, dt);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        if (!s) continue;
        s.px = s.x;
        s.py = s.y;
        s.vx *= drag;
        s.vy = s.vy * drag + 70 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.life -= dt;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        const k = s.life / s.max;
        ctx.globalAlpha = Math.min(1, k * 1.4) * (k < 0.35 && Math.random() > 0.6 ? 0.3 : 1);
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size;
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [rate, reach]);

  return <canvas ref={ref} className="layer h-full w-full" aria-hidden="true" />;
}
