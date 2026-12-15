export const maxChoices = 100;
// A JSON escape takes up to six bytes per UTF-16 unit, then base64 adds a third.
const maxHashLength = 4 + 4 * Math.ceil((600 + maxChoices * (48 * 6 + 32)) / 3);
export type Entry = { label: string; color: number };
export type Snapshot = { title: string; entries: Entry[] };
export const palette = [
  "#ff6666",
  "#ff944d",
  "#ffda52",
  "#b0ef50",
  "#52e88e",
  "#51ead5",
  "#64ceff",
  "#9ba6ff",
  "#c898ff",
  "#fa8bff",
  "#ff8ac2",
  "#ffad99",
];
export function entries(labels: string[]): Entry[] {
  return labels.map((label, i) => ({ label, color: i % palette.length }));
}
export function parseInput(value: string) {
  return value
    .split(/[\r\n\t]+/)
    .map((x) => x.trim())
    .filter(Boolean);
}
export function valid(x: unknown): x is Snapshot {
  if (!x || typeof x !== "object") return false;
  const s = x as Snapshot;
  return (
    typeof s.title === "string" &&
    s.title.length <= 80 &&
    Array.isArray(s.entries) &&
    s.entries.length >= 2 &&
    s.entries.length <= maxChoices &&
    s.entries.every(
      (e) =>
        e &&
        typeof e.label === "string" &&
        e.label.trim().length > 0 &&
        e.label.length <= 48 &&
        !/[\n\r\t]/.test(e.label) &&
        Number.isInteger(e.color) &&
        e.color >= 0 &&
        e.color < palette.length,
    )
  );
}
export function encode(s: Snapshot) {
  return (
    "#v1=" +
    btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(s))))
      .replaceAll("+", "-")
      .replaceAll("/", "_")
      .replace(/=+$/, "")
  );
}
export function decode(hash: string): Snapshot | null {
  if (!hash.startsWith("#v1=") || hash.length > maxHashLength) return null;
  try {
    const str = atob(hash.slice(4).replaceAll("-", "+").replaceAll("_", "/"));
    const data = JSON.parse(
      new TextDecoder().decode(Uint8Array.from(str, (c) => c.charCodeAt(0))),
    );
    return valid(data)
      ? {
          title: data.title,
          entries: data.entries.map(({ label, color }) => ({ label, color })),
        }
      : null;
  } catch {
    return null;
  }
}
export function shuffle(items: Entry[]) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
// The pointer is fixed at twelve o'clock. Land at the center of the chosen slice.
export function landing(start: number, count: number, index: number) {
  const center = 360 - ((index + 0.5) * 360) / count;
  return start + 1800 + ((center - (start % 360) + 360) % 360);
}
export function underPointer(angle: number, count: number) {
  return Math.floor((((360 - (angle % 360)) % 360) * count) / 360) % count;
}
export function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem("spincult:" + key) || "null");
  } catch {
    return null;
  }
}
export function write(key: string, value: unknown) {
  try {
    localStorage.setItem("spincult:" + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
