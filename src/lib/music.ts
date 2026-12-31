import { useSyncExternalStore } from "react";

import song from "@/assets/song.mp3.asset.json";

type MusicState = { started: boolean; playing: boolean; volume: number };

let state: MusicState = { started: false, playing: false, volume: 0.8 };
const listeners = new Set<() => void>();
function set(patch: Partial<MusicState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

let player: HTMLAudioElement | null = null;
let fade: ReturnType<typeof setInterval> | undefined;

const FADE_MS = 2600;
const STEP_MS = 80;

/**
 * Starts the song from its beginning with a fade-in. Only the envelope calls this, from the click that opens it;
 * nothing else on the site starts sound, so the song stays silent until then and after every refresh.
 */
export function startMusic() {
  if (state.started || typeof Audio === "undefined") return;
  player = new Audio(song.url);
  player.loop = true;
  player.volume = 0;
  player.addEventListener("pause", () => set({ playing: false }));
  player.addEventListener("play", () => set({ playing: true }));
  player.play().catch(() => set({ playing: false }));
  set({ started: true, playing: true });
  let elapsed = 0;
  fade = setInterval(() => {
    elapsed += STEP_MS;
    const k = Math.min(1, elapsed / FADE_MS);
    if (player) player.volume = state.volume * k * k;
    if (k >= 1) clearInterval(fade);
  }, STEP_MS);
}

export function toggleMusic() {
  if (!player) return;
  if (player.paused) void player.play().catch(() => {});
  else player.pause();
}

export function setMusicVolume(volume: number) {
  const v = Math.min(1, Math.max(0, volume));
  clearInterval(fade);
  if (player) player.volume = v;
  set({ volume: v });
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};
const read = () => state;

export function useMusic(): MusicState {
  return useSyncExternalStore(subscribe, read, read);
}
