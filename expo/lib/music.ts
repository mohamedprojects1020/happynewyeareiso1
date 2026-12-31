import { requireOptionalNativeModule } from "expo";
import { useSyncExternalStore } from "react";
import { Platform } from "react-native";

// expo-audio is native code: an app shell built before it was added has no module, and importing it would crash.
const available = Platform.OS === "web" || requireOptionalNativeModule("ExpoAudio") != null;
const audio: typeof import("expo-audio") | null = available ? require("expo-audio") : null;

type MusicState = { available: boolean; started: boolean; playing: boolean; volume: number };

let state: MusicState = { available, started: false, playing: false, volume: 0.8 };
const listeners = new Set<() => void>();
function set(patch: Partial<MusicState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

let player: import("expo-audio").AudioPlayer | null = null;
let fade: ReturnType<typeof setInterval> | undefined;

const FADE_MS = 2600;
const STEP_MS = 80;

/**
 * Starts the song from its beginning with a fade-in. Only the envelope calls this, from the tap that opens it;
 * nothing else in the app starts sound, so the song stays silent until then and after every relaunch.
 */
export function startMusic() {
  if (!audio || state.started) return;
  audio.setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
  player = audio.createAudioPlayer(require("../assets/song.mp3"));
  player.loop = true;
  player.volume = 0;
  player.play();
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
  if (state.playing) {
    player.pause();
    set({ playing: false });
  } else {
    player.play();
    set({ playing: true });
  }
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
