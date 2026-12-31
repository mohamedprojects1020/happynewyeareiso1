import { useEffect, useState } from "react";

import tree from "@/assets/names-tree.png.asset.json";
import { LETTER, POEM, TREE_LINE } from "@/lib/content";
import { FRIENDSHIP_START } from "@/lib/time";

import { Backdrop, Flourish, Glow, GoldButton, Particles, Reveal, TimeCards, useNow } from "./common";

const LETTER_STEP = 1700;

/** The personal message, one paragraph at a time, exactly as written. */
export function Letter({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="scene">
      <Backdrop light={36} strength={52} />
      <Particles count={14} />
      <div className="scene-body">
        <article dir="rtl" lang="ar" className="panel relative w-full max-w-[620px] px-[clamp(22px,6vw,48px)] py-[clamp(30px,7vw,52px)] font-letter text-cream">
          <Flourish className="mb-6" />
          {LETTER.map((paragraph, i) => (
            <Reveal key={i} delay={500 + i * LETTER_STEP} duration={1500} rise={12}>
              <p
                className={
                  i === 0
                    ? "mb-5 text-[clamp(24px,6.4vw,34px)] leading-[1.9] font-bold text-gold-bright"
                    : "mb-4 text-[clamp(19px,5vw,24px)] leading-[2.1]"
                }
              >
                {paragraph}
              </p>
            </Reveal>
          ))}
          <Reveal delay={500 + LETTER.length * LETTER_STEP}>
            <Flourish className="mt-6" />
          </Reveal>
        </article>
        <Reveal delay={900 + LETTER.length * LETTER_STEP} className="mt-9">
          <GoldButton label="CONTINUE" onClick={onContinue} />
        </Reveal>
      </div>
    </div>
  );
}

const COUPLET_TIME = 4400;

/** The poem, couplet by couplet, with time to read each one. No author, no changed line breaks. */
export function Poem({ onContinue }: { onContinue: () => void }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const first = setTimeout(() => setShown(1), 900);
    const rest = POEM.map((_, i) => setTimeout(() => setShown(i + 2), 900 + (i + 1) * COUPLET_TIME));
    return () => {
      clearTimeout(first);
      rest.forEach(clearTimeout);
    };
  }, []);
  return (
    <div className="scene">
      <Backdrop light={48} strength={42} />
      <Particles count={12} />
      <div className="scene-body">
        <Glow size="min(130vw, 760px)" strength={16} className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div dir="rtl" lang="ar" className="relative w-full max-w-[640px] font-poem text-cream">
          {POEM.map(([first, second], i) =>
            shown > i ? (
              <Reveal key={i} soft duration={2400} className="mb-[clamp(22px,5vw,36px)]">
                <p className="text-[clamp(20px,5.6vw,30px)] leading-[2.1]">{first}</p>
                <p className="text-[clamp(20px,5.6vw,30px)] leading-[2.1] text-gold-bright">{second}</p>
              </Reveal>
            ) : (
              <div key={i} className="invisible mb-[clamp(22px,5vw,36px)]" aria-hidden="true">
                <p className="text-[clamp(20px,5.6vw,30px)] leading-[2.1]">{first}</p>
                <p className="text-[clamp(20px,5.6vw,30px)] leading-[2.1]">{second}</p>
              </div>
            ),
          )}
        </div>
        <div className="relative mt-4 min-h-[52px]">
          {shown > POEM.length ? (
            <Reveal>
              <GoldButton label="CONTINUE" onClick={onContinue} />
            </Reveal>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** The original names tree, whole and untouched: glow first, then a few specks, then the picture settles. */
export function Tree({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="scene">
      <Backdrop light={40} strength={34} />
      <div className="scene-body">
        <Reveal soft duration={2200} className="pointer-events-none absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative h-[min(120vw,700px)] w-[min(120vw,700px)]">
            <Glow size="100%" strength={34} />
          </div>
        </Reveal>
        <Reveal delay={1200} duration={2000} rise={0} className="layer">
          <Particles count={12} seed={3} />
        </Reveal>
        <Reveal soft delay={2200} duration={2600} className="relative">
          <img
            src={tree.url}
            alt="The names tree"
            width={1479}
            height={1536}
            className="block h-auto max-h-[58svh] w-auto max-w-full object-contain shadow-[0_20px_60px_rgb(0_0_0/0.5)]"
          />
        </Reveal>
        <Reveal delay={5000} duration={1800} className="relative mt-7">
          <p dir="rtl" lang="ar" className="font-letter text-[clamp(22px,6vw,32px)] leading-[1.9] text-gold-bright">
            {TREE_LINE}
          </p>
        </Reveal>
        <Reveal delay={6400} className="relative mt-7">
          <GoldButton label="CONTINUE" onClick={onContinue} />
        </Reveal>
      </div>
    </div>
  );
}

/** A live count of the friendship since midnight on 27 July 2026 in Cairo. */
export function Friendship({ onContinue }: { onContinue: () => void }) {
  const now = useNow();
  return (
    <div className="scene">
      <Backdrop light={44} strength={56} />
      <Particles count={16} />
      <div className="scene-body">
        <Glow size="min(120vw, 680px)" strength={16} className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <Reveal className="relative">
          <h1 className="title-gold text-[clamp(26px,7vw,48px)] leading-[1.4] tracking-[0.2em]">OUR FRIENDSHIP</h1>
          <p className="mt-3 text-[clamp(12px,3.2vw,15px)] tracking-[0.3em] text-cream-soft">SINCE 27 JULY 2026</p>
        </Reveal>
        <Reveal delay={300} className="relative my-8">
          <Flourish />
        </Reveal>
        <Reveal delay={600} duration={1500} className="relative flex w-full justify-center">
          <TimeCards ms={now - FRIENDSHIP_START} />
        </Reveal>
        <Reveal delay={1400} className="relative mt-12">
          <GoldButton label="CONTINUE" onClick={onContinue} />
        </Reveal>
      </div>
    </div>
  );
}

/** The closing scene: two lines and nothing else. */
export function Final() {
  return (
    <div className="scene">
      <Backdrop light={48} strength={60} />
      <Particles count={36} kind="stars" />
      <Particles count={12} kind="hearts" seed={5} />
      <Particles count={16} seed={9} />
      <div className="scene-body">
        <Glow size="min(130vw, 780px)" strength={20} className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <Reveal soft delay={700} duration={2600} className="relative">
          <p className="text-[clamp(21px,5.6vw,38px)] leading-[1.7] tracking-[0.04em] text-cream">I Hope To Always See You Happy 🤍</p>
        </Reveal>
        <Reveal delay={2600} className="relative my-9">
          <Flourish />
        </Reveal>
        <Reveal soft delay={3600} duration={2800} className="relative">
          <h1 className="title-gold text-[clamp(26px,7vw,54px)] leading-[1.6] tracking-[0.05em]">Happy New Year, EISO ✨</h1>
        </Reveal>
      </div>
    </div>
  );
}
