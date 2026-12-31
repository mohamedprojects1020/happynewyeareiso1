import { NEW_YEAR_2027 } from "./time";

export const STAGES = [
  "countdown",
  "reveal",
  "password",
  "envelope",
  "letter",
  "poem",
  "tree",
  "friendship",
  "bouquet",
  "final",
] as const;
export type Stage = (typeof STAGES)[number];

export const STAGE_NAMES: Record<Stage, string> = {
  countdown: "Countdown",
  reveal: "New Year greeting",
  password: "Password",
  envelope: "Gift envelope",
  letter: "Personal message",
  poem: "Poem",
  tree: "Names tree",
  friendship: "Friendship timer",
  bouquet: "Rose bouquet",
  final: "Final greeting",
};

const GIFT_PASSWORD = "1062009";
const OWNER_CODE = "27072026";

export function checkPassword(input: string): boolean {
  return input.trim() === GIFT_PASSWORD;
}

export function checkOwnerCode(input: string): boolean {
  return input.trim() === OWNER_CODE;
}

/** Where the gift opens: the countdown until midnight in Cairo, the greeting after it. */
export function firstStage(now: number): Stage {
  return now >= NEW_YEAR_2027 ? "reveal" : "countdown";
}

/** Nothing past the countdown opens before the new year, unless the owner is previewing. */
export function canEnter(stage: Stage, now: number, preview: boolean): boolean {
  return preview || stage === "countdown" || now >= NEW_YEAR_2027;
}

export function nextStage(stage: Stage): Stage | undefined {
  return STAGES[STAGES.indexOf(stage) + 1];
}

export function previousStage(stage: Stage): Stage | undefined {
  return STAGES[STAGES.indexOf(stage) - 1];
}
