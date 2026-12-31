import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

import { splitTime } from "@/lib/time";
import { cn } from "@/lib/utils";

/** A steady pseudo-random number in 0..1 for item i, so scattered pieces keep their place between renders. */
export function rand(i: number, salt: number): number {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export function vars(values: Record<string, string | number>): CSSProperties {
  return values as CSSProperties;
}

export function useNow(interval = 250): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), interval);
    return () => clearInterval(id);
  }, [interval]);
  return now;
}

export function useViewport(): { width: number; height: number } {
  const [size, setSize] = useState(() => ({ width: window.innerWidth, height: window.innerHeight }));
  useEffect(() => {
    const onResize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return size;
}

type RevealProps = { delay?: number; duration?: number; rise?: number; soft?: boolean; className?: string; children: ReactNode };

/** Fades its children in after a delay. */
export function Reveal({ delay = 0, duration = 1200, rise = 16, soft = false, className, children }: RevealProps) {
  return (
    <div
      className={cn(soft ? "reveal-soft" : "reveal", className)}
      style={vars({ "--delay": `${delay}ms`, "--dur": `${duration}ms`, "--rise": `${rise}px` })}
    >
      {children}
    </div>
  );
}

/** Deep burgundy ground with one soft light. `light` is how far down the light sits, `strength` how bright. */
export function Backdrop({ light = 44, strength = 55 }: { light?: number; strength?: number }) {
  return <div className="layer backdrop" style={vars({ "--light": `${light}%`, "--strength": `${strength}%` })} />;
}

export function Glow({ size, strength = 30, className }: { size: number | string; strength?: number; className?: string }) {
  return <div className={cn("glow", className)} style={{ width: size, height: size, ...vars({ "--strength": `${strength}%` }) }} />;
}

type ParticlesProps = { count?: number; kind?: "dust" | "stars" | "hearts"; seed?: number };

/** Slow golden dust, quiet stars or tiny hearts scattered over the whole scene. */
export function Particles({ count = 18, kind = "dust", seed = 0 }: ParticlesProps) {
  return (
    <div className="layer" aria-hidden="true">
      {Array.from({ length: count }, (_, n) => {
        const i = n + seed * 97;
        const style = vars({
          "--x": `${rand(i, 1) * 100}%`,
          "--y": `${rand(i, 2) * 100}%`,
          "--s": `${kind === "stars" ? 1 + rand(i, 3) * 2 : 2 + rand(i, 3) * 3}px`,
          "--d": `${5 + rand(i, 4) * 7}s`,
          "--delay": `${-rand(i, 5) * 12}s`,
          "--o": 0.35 + rand(i, 6) * 0.55,
          "--dx": `${(rand(i, 7) - 0.5) * 40}px`,
        });
        if (kind === "hearts") {
          return (
            <svg key={n} className="speck speck-heart" style={style} viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2 0 3.6 1 5.4 3 1.8-2 3.4-3 5.4-3 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z" />
            </svg>
          );
        }
        return <span key={n} className={cn("speck", kind === "stars" && "speck-star")} style={style} />;
      })}
    </div>
  );
}

export function Flourish({ className }: { className?: string }) {
  return (
    <div className={cn("flourish", className)} aria-hidden="true">
      <span />
    </div>
  );
}

type GoldButtonProps = { label: string; onClick?: () => void; quiet?: boolean; type?: "button" | "submit"; className?: string };

export function GoldButton({ label, onClick, quiet = false, type = "button", className }: GoldButtonProps) {
  return (
    <button type={type} onClick={onClick} className={cn("gold-btn", quiet && "gold-btn-quiet", className)}>
      {label}
    </button>
  );
}

const two = (n: number) => String(n).padStart(2, "0");

/** Days, hours, minutes and seconds on four glass cards; each figure slides in as it changes. */
export function TimeCards({ ms }: { ms: number }) {
  const t = splitTime(ms);
  const cards: [string, string][] = [
    [two(t.days), "DAYS"],
    [two(t.hours), "HOURS"],
    [two(t.minutes), "MINUTES"],
    [two(t.seconds), "SECONDS"],
  ];
  return (
    <div className="time-row" role="timer" aria-label={`${t.days} days, ${t.hours} hours, ${t.minutes} minutes, ${t.seconds} seconds`}>
      {cards.map(([value, label]) => (
        <div key={label} className="time-card" aria-hidden="true">
          <span className="time-figure">
            <span key={value}>{value}</span>
          </span>
          <div className="time-label">{label}</div>
        </div>
      ))}
    </div>
  );
}
