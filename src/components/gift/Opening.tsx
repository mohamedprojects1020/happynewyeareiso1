import { useEffect, useRef, useState, type FormEvent } from "react";

import night from "@/assets/night.jpg.asset.json";
import { EARLY_MESSAGE } from "@/lib/content";
import { checkPassword } from "@/lib/gift";
import { NEW_YEAR_2027 } from "@/lib/time";

import { Backdrop, Flourish, Glow, GoldButton, Particles, Reveal, TimeCards, useNow } from "./common";
import { Fireworks } from "./Fireworks";

function NightSky() {
  return (
    <>
      <div className="layer night" style={{ backgroundImage: `url(${night.url})` }} />
      <div className="layer night-veil" />
    </>
  );
}

/** The first and only thing a visitor sees before midnight in Cairo. */
export function Countdown({ onDone, onSecret }: { onDone: () => void; onSecret: () => void }) {
  const now = useNow();
  const left = NEW_YEAR_2027 - now;
  const [early, setEarly] = useState(false);
  const taps = useRef<number[]>([]);
  const fired = useRef(false);

  useEffect(() => {
    if (left <= 0 && !fired.current) {
      fired.current = true;
      onDone();
    }
  }, [left, onDone]);

  // The owner's way in on the public site: seven quick clicks on the title, then the owner code.
  const onTitle = () => {
    const t = Date.now();
    taps.current = [...taps.current.filter((x) => t - x < 4000), t];
    if (taps.current.length >= 7) {
      taps.current = [];
      onSecret();
    }
  };

  return (
    <div className="scene">
      <NightSky />
      <Fireworks rate={0.7} reach={0.42} />
      <Particles count={22} />
      <div className="scene-body">
        <Reveal duration={1600}>
          <h1 onClick={onTitle} className="title-gold cursor-default text-[clamp(22px,6vw,42px)] leading-[1.5] tracking-[0.18em] select-none">
            COUNTING DOWN TO 2027 ✨
          </h1>
        </Reveal>
        <Reveal delay={300} className="my-8">
          <Flourish />
        </Reveal>
        <Reveal delay={600} duration={1500} className="flex w-full justify-center">
          <TimeCards ms={left} />
        </Reveal>
        <Reveal delay={1200} className="mt-12">
          <GoldButton label="ENTER" quiet onClick={() => setEarly(true)} />
        </Reveal>
      </div>
      {early ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Too early"
          className="absolute inset-0 flex items-center justify-center bg-ink/70 p-6 backdrop-blur-sm"
          onClick={() => setEarly(false)}
        >
          <Reveal duration={500} rise={20} className="w-full max-w-[440px]">
            <div className="panel px-7 py-9 text-center" onClick={(e) => e.stopPropagation()}>
              <div dir="rtl" lang="ar" className="font-letter text-cream">
                <p className="text-[clamp(24px,6.5vw,32px)] leading-[1.8] text-gold-bright">{EARLY_MESSAGE[0]}</p>
                <p className="mt-3 text-[clamp(18px,5vw,22px)] leading-[2]">{EARLY_MESSAGE[1]}</p>
              </div>
              <Flourish className="my-6" />
              <GoldButton label="OK" quiet onClick={() => setEarly(false)} />
            </div>
          </Reveal>
        </div>
      ) : null}
    </div>
  );
}

/** Midnight: the greeting, then on to the password. */
export function NewYear({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const id = setTimeout(onDone, 7500);
    return () => clearTimeout(id);
  }, [onDone]);
  return (
    <div className="scene">
      <NightSky />
      <Backdrop light={46} strength={35} />
      <Fireworks rate={1.6} reach={0.7} />
      <Particles count={28} />
      <div className="scene-body">
        <Glow size="min(120vw, 720px)" strength={22} className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <h1 className="title-gold relative">
          <Reveal soft delay={500} duration={2200}>
            <span className="block text-[clamp(26px,7.5vw,56px)] leading-[1.4] tracking-[0.16em]">HAPPY NEW YEAR,</span>
          </Reveal>
          <Reveal soft delay={1900} duration={2400}>
            <span className="mt-2 block text-[clamp(52px,17vw,120px)] leading-[1.2] tracking-[0.14em]">EISO ✨</span>
          </Reveal>
        </h1>
        <Reveal delay={3200} className="relative mt-8">
          <Flourish />
        </Reveal>
      </div>
    </div>
  );
}

type PasswordProps = {
  onUnlock: () => void;
  title?: string;
  action?: string;
  check?: (input: string) => boolean;
  onCancel?: () => void;
};

/** A quiet gate. The same screen asks for the owner code, with its own title and check. */
export function Password({ onUnlock, title = "ENTER THE PASSWORD", action = "UNLOCK", check = checkPassword, onCancel }: PasswordProps) {
  const [value, setValue] = useState("");
  const [wrong, setWrong] = useState(0);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (check(value)) onUnlock();
    else {
      setValue("");
      setWrong((n) => n + 1);
    }
  };
  return (
    <div className="scene">
      <Backdrop light={42} strength={50} />
      <Particles count={16} />
      <div className="scene-body">
        <Glow size="min(110vw, 620px)" strength={18} className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <form onSubmit={submit} className="relative flex w-full max-w-[380px] flex-col items-center">
          <Reveal>
            <h1 className="title-gold text-[clamp(20px,5.4vw,30px)] leading-[1.5] tracking-[0.2em]">{title}</h1>
          </Reveal>
          <Reveal delay={200} className="my-7">
            <Flourish />
          </Reveal>
          <Reveal delay={400} className="w-full">
            <div key={wrong} className={wrong ? "shake" : undefined}>
              <input
                aria-label="Password"
                aria-invalid={wrong > 0}
                aria-describedby="gate-error"
                className="gift-input"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
            </div>
          </Reveal>
          <p id="gate-error" role="alert" className="mt-4 min-h-[24px] text-[15px] tracking-[0.04em] text-rose">
            {wrong ? "That is not the one. Try again." : ""}
          </p>
          <Reveal delay={600} className="mt-4 flex flex-col items-center gap-3">
            <GoldButton label={action} type="submit" />
            {onCancel ? <GoldButton label="BACK" quiet onClick={onCancel} /> : null}
          </Reveal>
        </form>
      </div>
    </div>
  );
}
