// Both moments are midnight in Africa/Cairo, written as UTC instants so every visitor agrees.
// 1 Jan 2027 is winter time (UTC+2); 27 Jul 2026 is Egyptian summer time (UTC+3). src/test/gift.test.ts checks both.
export const NEW_YEAR_2027 = Date.UTC(2026, 11, 31, 22, 0, 0);
export const FRIENDSHIP_START = Date.UTC(2026, 6, 26, 21, 0, 0);

export type TimeParts = { days: number; hours: number; minutes: number; seconds: number };

/** Whole days, hours, minutes and seconds in a span of milliseconds; never negative. */
export function splitTime(ms: number): TimeParts {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}
