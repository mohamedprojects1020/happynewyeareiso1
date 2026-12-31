import { useEffect, useRef, useState } from "react";

import leavesArt from "@/assets/leaves.png.asset.json";
import petalArt from "@/assets/petal.png.asset.json";
import ribbonArt from "@/assets/ribbon.png.asset.json";
import roseArt from "@/assets/rose.png.asset.json";
import rose2Art from "@/assets/rose2.png.asset.json";
import wrapFrontArt from "@/assets/wrap-front.png.asset.json";
import wrapArt from "@/assets/wrap.png.asset.json";

import { Backdrop, GoldButton, Particles, rand, Reveal, useViewport, vars } from "./common";

// Where each rose rests, as fractions of the wrap's box, back row first so the front ones overlap them.
const ROSES: { x: number; y: number; size: number }[] = [
  { x: 0.3, y: 0.13, size: 0.3 },
  { x: 0.5, y: 0.09, size: 0.32 },
  { x: 0.7, y: 0.13, size: 0.3 },
  { x: 0.19, y: 0.23, size: 0.29 },
  { x: 0.81, y: 0.23, size: 0.29 },
  { x: 0.39, y: 0.22, size: 0.33 },
  { x: 0.61, y: 0.22, size: 0.33 },
  { x: 0.3, y: 0.33, size: 0.3 },
  { x: 0.7, y: 0.33, size: 0.3 },
  { x: 0.5, y: 0.34, size: 0.34 },
];

// The staging, in seconds from entering the scene.
const FLY = 1.2;
const FLY_GAP = 0.42;
const FLY_TIME = 2.2;
const LEAVES = 6.2;
const ARRANGE = 7.4;
const WRAP = 9.0;
const FOLD = 9.9;
const RIBBON = 11.6;
const PLACE = 13.0;
const TITLE = 14.6;
const END = 16;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (v: number) => 1 - Math.pow(1 - clamp01(v), 3);
const easeInOut = (v: number) => {
  const c = clamp01(v);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};
const overshoot = (v: number) => {
  const c = clamp01(v) - 1;
  return 1 + 2.2 * c * c * c + 1.2 * c * c;
};

type BouquetProps = { onContinue: () => void; onReplay: () => void };

/** The bouquet is never shown finished: roses arrive one by one, then leaves, paper, ribbon, and it is set down. */
export function Bouquet({ onContinue, onReplay }: BouquetProps) {
  const { width, height } = useViewport();
  const W = Math.round(Math.min(width - 88, 340, ((height - 120) * 0.52) / 1.5));
  const H = W * 1.5;
  const parts = useRef<Record<string, HTMLElement | null>>({});
  const part = (name: string) => (el: HTMLElement | null) => {
    parts.current[name] = el;
  };
  const started = useRef(0);
  const [petals, setPetals] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const a = setTimeout(() => setPetals(true), RIBBON * 1000);
    const b = setTimeout(() => setFinished(true), (TITLE + 1.2) * 1000);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  useEffect(() => {
    if (!started.current) started.current = performance.now();
    const put = (name: string, opacity: number, transform: string) => {
      const el = parts.current[name];
      if (!el) return;
      el.style.opacity = String(opacity);
      el.style.transform = transform;
    };
    const apply = (t: number) => {
      const cx = 0.5 * W;
      const cy = 0.22 * H;
      const far = Math.max(width, height) * 0.75;
      ROSES.forEach((spot, i) => {
        const size = spot.size * W;
        const tx = spot.x * W;
        const ty = spot.y * H;
        // First gathered loosely around the middle, then drawn in to a balanced arrangement.
        const gx = cx + (tx - cx) * 1.5 + (rand(i, 1) - 0.5) * 26;
        const gy = cy + (ty - cy) * 1.5 + (rand(i, 2) - 0.5) * 26;
        const angle = i * 2.4 + 0.6;
        const sx = cx + Math.cos(angle) * far;
        const sy = cy + Math.sin(angle) * far;
        const fly = easeOut((t - FLY - i * FLY_GAP) / FLY_TIME);
        const settle = easeInOut((t - ARRANGE) / 1.5);
        const x = sx + (gx - sx) * fly + (tx - gx) * settle;
        const y = sy + (gy - sy) * fly + (ty - gy) * settle;
        const rest = (rand(i, 3) - 0.5) * 50;
        const spin = rest + (1 - fly) * (rand(i, 4) > 0.5 ? 200 : -200) + (1 - settle) * (rand(i, 5) - 0.5) * 30;
        put(`rose${i}`, clamp01(fly * 5), `translate(${x - size / 2}px, ${y - size / 2}px) rotate(${spin}deg) scale(${0.55 + 0.45 * fly})`);
      });
      const l = easeOut((t - LEAVES) / 1.6);
      put("leaves", clamp01(l * 2.5), `translateY(${(1 - l) * 90}px) scale(${0.7 + 0.3 * l})`);
      const w = easeOut((t - WRAP) / 1.4);
      put("wrap", w, `translateY(${(1 - w) * 46}px) scale(${0.88 + 0.12 * w})`);
      const fl = easeInOut((t - FOLD) / 1.2);
      put("foldLeft", clamp01(fl * 3), `translateX(${-(1 - fl) * W * 0.1}px) rotate(${(1 - fl) * -8}deg) scaleX(${0.35 + 0.65 * fl})`);
      const fr = easeInOut((t - FOLD - 0.5) / 1.2);
      put("foldRight", clamp01(fr * 3), `translateX(${(1 - fr) * W * 0.1}px) rotate(${(1 - fr) * 8}deg) scaleX(${0.35 + 0.65 * fr})`);
      const r = (t - RIBBON) / 1.1;
      const o = overshoot(r);
      put("ribbon", clamp01(r * 4), `scale(${0.15 + 0.85 * o}, ${0.5 + 0.5 * o})`);
      const d = clamp01((t - PLACE) / 1.5);
      put("group", 1, `translateY(${-34 + 34 * overshoot(d)}px) rotate(${Math.sin(d * Math.PI) * -2.2}deg)`);
      const p = easeOut((t - TITLE) / 1.3);
      put("title", p, `translateY(${(1 - p) * 12}px)`);
    };
    let raf = 0;
    const frame = (ts: number) => {
      const t = Math.min(END, (ts - started.current) / 1000);
      apply(t);
      if (t < END) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [W, H, width, height]);

  const bow = W * 0.46;
  return (
    <div className="scene">
      <Backdrop light={42} strength={46} />
      <Particles count={18} />
      <div className="scene-body overflow-hidden">
        <h1 ref={part("title")} className="title-gold relative min-h-[56px] text-[clamp(30px,8vw,48px)] leading-[1.4] tracking-[0.24em] opacity-0">
          FOR EISO
        </h1>
        <div ref={part("group")} role="img" aria-label="A bouquet of red roses for Eiso" className="relative mt-8 shrink-0" style={{ width: W, height: H }}>
          <img ref={part("wrap")} src={wrapArt.url} alt="" className="absolute inset-0 h-full w-full object-contain opacity-0" />
          <img
            ref={part("leaves")}
            src={leavesArt.url}
            alt=""
            className="absolute object-contain opacity-0"
            style={{ left: W * 0.02, top: -H * 0.05, width: W * 0.96, height: W * 0.96 * (527 / 600) }}
          />
          {ROSES.map((spot, i) => (
            <img
              key={i}
              ref={part(`rose${i}`)}
              src={i % 2 === 0 ? roseArt.url : rose2Art.url}
              alt=""
              className="absolute top-0 left-0 object-contain opacity-0 will-change-transform"
              style={{ width: spot.size * W, height: spot.size * W }}
            />
          ))}
          <div ref={part("foldLeft")} className="absolute top-0 left-0 origin-left overflow-hidden opacity-0" style={{ width: W / 2, height: H }}>
            <img src={wrapFrontArt.url} alt="" className="max-w-none object-contain" style={{ width: W, height: H }} />
          </div>
          <div ref={part("foldRight")} className="absolute top-0 origin-right overflow-hidden opacity-0" style={{ left: W / 2, width: W / 2, height: H }}>
            <img src={wrapFrontArt.url} alt="" className="max-w-none object-contain" style={{ width: W, height: H, marginLeft: -W / 2 }} />
          </div>
          <img
            ref={part("ribbon")}
            src={ribbonArt.url}
            alt=""
            className="absolute object-contain opacity-0"
            style={{ left: (W - bow) / 2, top: H * 0.8 - bow * 0.27, width: bow, height: bow }}
          />
        </div>
        <div className="relative mt-8 flex min-h-[52px] flex-wrap justify-center gap-3">
          {finished ? (
            <>
              <Reveal duration={900}>
                <GoldButton label="REPLAY" quiet onClick={onReplay} />
              </Reveal>
              <Reveal delay={150} duration={900}>
                <GoldButton label="CONTINUE" onClick={onContinue} className="min-w-[150px]" />
              </Reveal>
            </>
          ) : null}
        </div>
      </div>
      {petals ? (
        <div className="layer" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <img
              key={i}
              src={petalArt.url}
              alt=""
              className="petal"
              style={vars({
                "--x": `${8 + rand(i, 14) * 84}%`,
                "--s": `${16 + rand(i, 11) * 14}px`,
                "--d": `${11 + rand(i, 12) * 9}s`,
                "--delay": `${-rand(i, 13) * 6}s`,
                "--sway": `${(rand(i, 15) - 0.5) * 90}px`,
              })}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
