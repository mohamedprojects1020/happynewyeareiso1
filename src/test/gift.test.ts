import { expect, test } from "vitest";

import { canEnter, checkPassword, firstStage, STAGES } from "@/lib/gift";
import { FRIENDSHIP_START, NEW_YEAR_2027, splitTime } from "@/lib/time";

const cairo = (t: number) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  })
    .format(t)
    .replace(",", "");

test("the countdown ends at midnight on 1 January 2027 in Cairo", () => {
  expect(cairo(NEW_YEAR_2027)).toBe("2027-01-01 00:00:00");
});

test("the friendship timer starts at midnight on 27 July 2026 in Cairo", () => {
  expect(cairo(FRIENDSHIP_START)).toBe("2026-07-27 00:00:00");
});

test("a span splits into days, hours, minutes and seconds", () => {
  expect(splitTime(((2 * 24 + 3) * 3600 + 4 * 60 + 5) * 1000 + 999)).toEqual({ days: 2, hours: 3, minutes: 4, seconds: 5 });
  expect(splitTime(-5000)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
});

test("the password is 1062009", () => {
  expect(checkPassword("1062009")).toBe(true);
  expect(checkPassword(" 1062009 ")).toBe(true);
  expect(checkPassword("1062008")).toBe(false);
  expect(checkPassword("")).toBe(false);
});

test("the gift opens on the countdown before midnight and on the greeting after", () => {
  expect(firstStage(NEW_YEAR_2027 - 1)).toBe("countdown");
  expect(firstStage(NEW_YEAR_2027)).toBe("reveal");
});

test("nothing past the countdown opens before midnight without owner preview", () => {
  for (const stage of STAGES.slice(1)) {
    expect(canEnter(stage, NEW_YEAR_2027 - 1, false)).toBe(false);
    expect(canEnter(stage, NEW_YEAR_2027 - 1, true)).toBe(true);
    expect(canEnter(stage, NEW_YEAR_2027, false)).toBe(true);
  }
});

test("the sequence is in the requested order", () => {
  expect([...STAGES]).toEqual([
    "countdown", "reveal", "password", "envelope", "letter", "poem", "tree", "friendship", "bouquet", "final",
  ]);
});

import { isPreviewHost } from "@/lib/preview-host";

test("the one-tap owner preview shows only on Lovable preview addresses, never a published one", () => {
  const id = "fbb20d1b-6367-49bd-b7a9-a26e8da4ec3f";
  for (const host of [`id-preview--${id}.lovable.app`, `id-preview-6--${id}.lovable.app`, "preview--eiso-2027.lovable.app", `${id}.lovableproject.com`, "localhost"]) {
    expect(isPreviewHost(host)).toBe(true);
  }
  for (const host of ["eiso-2027.lovable.app", `project--${id}.lovable.app`, "eiso2027.com", "id-preview--x.evil.com", "memo.github.io"]) {
    expect(isPreviewHost(host)).toBe(false);
  }
});
