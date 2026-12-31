import { useEffect, useRef, useState } from "react";

import seal from "@/assets/seal.png.asset.json";
import { startMusic } from "@/lib/music";
import { cn } from "@/lib/utils";

import { Backdrop, Glow, GoldButton, Particles, Reveal, useViewport } from "./common";

/** The burgundy envelope with its gold seal. Clicking it starts the song and lets the letter out. */
export function Envelope({ onOpened }: { onOpened: () => void }) {
  const { width, height } = useViewport();
  const W = Math.round(Math.min(width - 56, 400, height * 0.5));
  const H = Math.round(W * 0.68);
  const flapH = Math.round(H * 0.6);
  const sealSize = Math.round(W * 0.3);
  const [opening, setOpening] = useState(false);
  const done = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(done.current), []);

  const open = () => {
    if (opening) return;
    setOpening(true);
    // The one place the song starts, inside the visitor's own click.
    startMusic();
    done.current = setTimeout(onOpened, 3700);
  };

  return (
    <div className="scene">
      <Backdrop light={46} strength={58} />
      <Particles count={20} />
      <div className="scene-body">
        <Reveal duration={1500} rise={24}>
          <div className="envelope-float">
            <button
              type="button"
              onClick={open}
              aria-label="Open the envelope"
              className={cn("relative flex cursor-pointer items-end rounded-md outline-offset-8 focus-visible:outline-2 focus-visible:outline-gold-bright", opening && "env-open")}
              style={{ width: W, height: H + flapH }}
            >
              <span className="absolute" style={{ left: W / 2, top: flapH + H / 2 }}>
                <Glow size={W * 1.7} strength={30} className="-translate-x-1/2 -translate-y-1/2" />
              </span>
              <span className="relative block rounded-md shadow-[0_24px_44px_rgb(0_0_0/0.55)]" style={{ width: W, height: H }}>
                {/* inside of the envelope */}
                <span className="absolute inset-0 rounded-md bg-wine-deep" />
                {/* the flap once it has swung open, behind the letter */}
                <svg className="env-flap-open absolute left-0" style={{ top: -flapH }} width={W} height={flapH}>
                  <defs>
                    <linearGradient id="env-inner" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="var(--burgundy)" />
                      <stop offset="1" stopColor="var(--wine)" />
                    </linearGradient>
                  </defs>
                  <path d={`M0 ${flapH} L${W / 2} 4 L${W} ${flapH} Z`} fill="url(#env-inner)" stroke="var(--gold-deep)" strokeWidth={1} strokeLinejoin="round" />
                </svg>
                {/* the letter */}
                <span
                  className="env-letter absolute flex flex-col items-center rounded bg-cream shadow-[0_2px_10px_rgb(0_0_0/0.35)]"
                  style={{ left: W * 0.07, top: H * 0.06, width: W * 0.86, height: H * 0.88, paddingTop: H * 0.12 }}
                >
                  <span className="text-[13px] tracking-[0.3em] text-burgundy">FOR EISO</span>
                  <span className="mt-2.5 h-px w-[46%] bg-gold-deep/60" />
                  <span className="mt-3.5 h-px w-[64%] bg-gold-deep/25" />
                  <span className="mt-3 h-px w-[58%] bg-gold-deep/25" />
                </span>
                {/* the pocket in front of the letter */}
                <svg className="absolute inset-0" width={W} height={H}>
                  <defs>
                    <linearGradient id="env-side" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="var(--burgundy-bright)" />
                      <stop offset="1" stopColor="var(--burgundy)" />
                    </linearGradient>
                    <linearGradient id="env-base" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="var(--burgundy-bright)" />
                      <stop offset="1" stopColor="var(--wine)" />
                    </linearGradient>
                  </defs>
                  <path d={`M0 3 L${W * 0.52} ${H * 0.56} L0 ${H - 3} Z`} fill="url(#env-side)" />
                  <path d={`M${W} 3 L${W * 0.48} ${H * 0.56} L${W} ${H - 3} Z`} fill="var(--burgundy)" />
                  <path d={`M3 ${H} L${W / 2} ${H * 0.5} L${W - 3} ${H} Z`} fill="url(#env-base)" stroke="var(--gold-deep)" strokeOpacity={0.55} strokeWidth={1} strokeLinejoin="round" />
                </svg>
                {/* the flap, closed */}
                <svg className="env-flap-closed absolute top-0 left-0" width={W} height={flapH}>
                  <defs>
                    <linearGradient id="env-flap" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="var(--burgundy)" />
                      <stop offset="1" stopColor="var(--burgundy-bright)" />
                    </linearGradient>
                  </defs>
                  <path d={`M0 0 L${W} 0 L${W / 2} ${flapH - 4} Z`} fill="url(#env-flap)" stroke="var(--gold)" strokeOpacity={0.7} strokeWidth={1} strokeLinejoin="round" />
                </svg>
                {/* the seal on the point of the flap */}
                <img
                  src={seal.url}
                  alt="Gold wax seal with the letter E"
                  className="env-seal absolute drop-shadow-[0_6px_10px_rgb(0_0_0/0.5)]"
                  style={{ left: (W - sealSize) / 2, top: flapH - sealSize * 0.62, width: sealSize, height: sealSize }}
                />
              </span>
            </button>
          </div>
        </Reveal>
        <div className="mt-12 min-h-[52px]">
          {opening ? null : (
            <Reveal delay={900}>
              <GoldButton label="OPEN YOUR GIFT" onClick={open} />
            </Reveal>
          )}
        </div>
      </div>
    </div>
  );
}
