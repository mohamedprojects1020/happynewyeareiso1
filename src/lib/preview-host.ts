const SUFFIXES = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"];
const LIVE_SUFFIXES = [".lovableproject.com", ".lovableproject-dev.com"];

/** Whether a web address is one of Lovable's preview addresses (or the editor's own machine), not a published one. */
export function isPreviewHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (host === "localhost" || host === "127.0.0.1") return true;
  if (LIVE_SUFFIXES.some((s) => host.endsWith(s))) return true;
  const suffix = SUFFIXES.find((s) => host.endsWith(s));
  if (!suffix) return false;
  const labels = host.slice(0, -suffix.length).split(".");
  const first = labels[0] ?? "";
  if (/^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(first)) return labels.length <= 2;
  if (/^live--[0-9a-f-]{36}(?:-thr[_-][a-z0-9]+)?$/.test(first)) return labels.length === 2;
  return labels.length === 1 && /^project--[0-9a-f-]{36}-dev$/.test(first);
}
