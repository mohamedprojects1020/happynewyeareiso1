import { ChevronLeft, Music, Pause, Play, X } from "lucide-react";
import { useState } from "react";

import { STAGE_NAMES, STAGES, type Stage } from "@/lib/gift";
import { setMusicVolume, toggleMusic, useMusic } from "@/lib/music";

import { vars } from "./common";

/** A small gold note in the corner once the song has begun: play or pause, and the volume. */
export function MusicControl() {
  const music = useMusic();
  const [open, setOpen] = useState(false);
  if (!music.started) return null;
  return (
    <div className="absolute top-3 right-3 flex items-center gap-2">
      {open ? (
        <div className="chrome-btn cursor-default gap-1 pr-4 pl-1">
          <button
            type="button"
            aria-label={music.playing ? "Pause music" : "Play music"}
            onClick={toggleMusic}
            className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full hover:text-cream"
          >
            {music.playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
          </button>
          <input
            type="range"
            className="volume"
            aria-label="Music volume"
            min={0}
            max={100}
            value={Math.round(music.volume * 100)}
            onChange={(e) => setMusicVolume(Number(e.target.value) / 100)}
            style={vars({ "--fill": `${music.volume * 100}%` })}
          />
        </div>
      ) : null}
      <button type="button" aria-label={open ? "Hide music controls" : "Music controls"} onClick={() => setOpen((v) => !v)} className="chrome-btn">
        {open ? <X size={18} /> : <Music size={18} className={music.playing ? undefined : "opacity-60"} />}
      </button>
    </div>
  );
}

export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" aria-label="Back" onClick={onClick} className="chrome-btn absolute top-3 left-3">
      <ChevronLeft size={20} />
    </button>
  );
}

type OwnerPreviewProps = { stage: Stage; onJump: (stage: Stage) => void; onReplay: () => void; onExit: () => void };

/** The owner's rehearsal panel. It exists only while preview is on, which no visitor can switch on by accident. */
export function OwnerPreview({ stage, onJump, onReplay, onExit }: OwnerPreviewProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" aria-label="Owner preview" onClick={() => setOpen(true)} className="chrome-btn chrome-label absolute top-3 left-3">
        PREVIEW
      </button>
      {open ? (
        <div role="dialog" aria-modal="true" aria-label="Owner preview" className="absolute inset-0 flex items-end justify-center bg-ink/70 p-4 backdrop-blur-sm sm:items-center" onClick={() => setOpen(false)}>
          <div className="panel max-h-full w-full max-w-[420px] overflow-y-auto p-5 text-left" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[15px] tracking-[0.24em] text-gold-bright">OWNER PREVIEW</h2>
              <button type="button" aria-label="Close preview panel" onClick={() => setOpen(false)} className="chrome-btn">
                <X size={18} />
              </button>
            </div>
            <ul>
              {STAGES.map((s, i) => (
                <li key={s}>
                  <button
                    type="button"
                    aria-current={s === stage ? "step" : undefined}
                    onClick={() => {
                      onJump(s);
                      setOpen(false);
                    }}
                    className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-lg px-3 text-left text-[16px] text-cream hover:bg-cream/5 aria-[current]:text-gold-bright"
                  >
                    <span>
                      {i + 1}. {STAGE_NAMES[s]}
                    </span>
                    {s === stage ? <span className="text-[11px] tracking-[0.2em] text-gold">NOW</span> : null}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  onReplay();
                  setOpen(false);
                }}
                className="gold-btn min-w-0 flex-1 px-4"
              >
                REPLAY THIS SECTION
              </button>
              <button
                type="button"
                onClick={() => {
                  onExit();
                  setOpen(false);
                }}
                className="gold-btn gold-btn-quiet min-w-0 flex-1 px-4"
              >
                LEAVE PREVIEW
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
