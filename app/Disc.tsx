import { theme, SectorArt, Trim } from "./WheelArt";
import { palette, type Entry } from "./model";

function Pips({ value }: { value: number }) {
  const points = [
    [0, 0],
    [-13, -13],
    [13, 13],
    [13, -13],
    [-13, 13],
    [-13, 0],
    [13, 0],
  ];
  return (
    <g transform="translate(0,-120) scale(1.95)">
      {points.map(([x, y], i) =>
        (i === 0 ? value % 2 === 1 : i <= value - (value % 2)) ? (
          <circle key={i} cx={x} cy={y} r={5.6} />
        ) : null,
      )}
    </g>
  );
}
function lines(label: string) {
  if (label.length < 12) return [label];
  const words = label.split(/\s+/),
    rows: string[] = [];
  const max = Math.max(10, Math.ceil(label.length / 3));
  for (let word of words) {
    while (word.length > max) {
      rows.push(word.slice(0, max));
      word = word.slice(max);
    }
    if (rows.length && rows.at(-1)!.length + word.length + 1 <= max)
      rows[rows.length - 1] += " " + word;
    else rows.push(word);
  }
  return rows;
}
function Label({ label, n, kind }: { label: string; n: number; kind: string }) {
  const roulette = kind === "roulette-wheel",
    radial =
      kind === "food-wheel" ||
      kind === "workout-wheel" ||
      n >= 10 ||
      label.length > 9;
  const rows = kind === "workout-wheel" ? label.split(" ") : lines(label);
  const style = theme(kind);
  const radius =
    style?.radius ?? (roulette ? 171 : radial ? 121 : n === 2 ? 95 : 125);
  const font = style
    ? Math.min(
        kind === "workout-wheel" || kind === "food-wheel" ? 18 : 16,
        (kind === "movie-wheel" ? 118 : kind === "food-wheel" ? 82 : 92) /
          (Math.max(...rows.map((l) => l.length)) * 0.72),
      )
    : roulette
      ? 14
      : Math.min(
          n === 2 ? 29 : n <= 8 ? 24 : 17,
          Math.floor((n >= 16 ? 22 : n >= 10 ? 37 : 54) / rows.length),
          (radial ? 126 : Math.min(174, 620 / n)) /
            (Math.max(...rows.map((l) => l.length)) * 0.74),
        );
  return (
    <text
      textAnchor="middle"
      fontSize={font}
      fontWeight="bold"
      transform={`translate(0 -${radius}) rotate(${radial && !roulette ? 90 : 0})`}
    >
      {rows.map((l, i) => (
        <tspan
          key={i}
          x="0"
          y={(i - (rows.length - 1) / 2) * font * 1.04 + font * 0.34}
        >
          {l}
        </tspan>
      ))}
    </text>
  );
}
function paint(kind: string, i: number, color: number) {
  switch (kind) {
    case "yes-no-wheel":
      return i % 2 ? "#ef4444" : "#22c55e";
    case "truth-or-dare":
      return i % 2 ? "#ff8b67" : "#6edcfe";
    case "coin-flip":
      return i ? "#eab308" : "#facc15";
    case "roulette-wheel":
      return !i ? "green" : i % 2 ? "#dc1717" : "black";
    case "dice-roller":
      return i % 2 ? "black" : "white";
    case "magic-8-ball":
      return ["#0f172a", "#1e3a8a", "#172554", "#1d4ed8"][i % 4];
    default:
      return palette[color];
  }
}
export function Disc({ kind, items }: { kind: string; items: Entry[] }) {
  const style = theme(kind);
  const rim =
    style?.edge ??
    (kind === "roulette-wheel" || kind === "coin-flip" ? "#eab308" : "white");
  const n = items.length,
    step = 360 / n,
    magic = kind === "magic-8-ball",
    roulette = kind === "roulette-wheel",
    dice = kind === "dice-roller",
    coin = kind === "coin-flip";
  const x = 196 * Math.sin((step * Math.PI) / 180),
    y = -196 * Math.cos((step * Math.PI) / 180);
  return (
    <svg viewBox="-200 -200 400 400" aria-hidden="true">
      <circle r="199" fill={rim} />
      {items.map(({ label, color }, i) => {
        const fill = style
          ? style.colors[
              (kind === "food-wheel" ? color : i) % style.colors.length
            ]
          : paint(kind, i, color);
        return (
          <g key={i} transform={`rotate(${i * step})`}>
            <path
              d={`M0 0 L0 -196 A196 196 0 0 1 ${x} ${y} Z`}
              fill={fill}
              stroke={style?.line ?? (kind === "custom-wheel" ? "#0004" : fill)}
              strokeWidth={style || kind === "custom-wheel" ? 1 : 0.42}
            />
            <g
              transform={`rotate(${step / 2})`}
              fill={
                style?.ink ??
                (magic || roulette || fill === "black" ? "white" : "#08090b")
              }
            >
              {style && <SectorArt kind={kind} label={label} />}
              {dice ? (
                <Pips value={Number(label)} />
              ) : (
                <Label label={label} n={n} kind={kind} />
              )}
            </g>
          </g>
        );
      })}
      <circle r="196" fill="none" stroke={rim} strokeWidth="6" />
      {style ? (
        <Trim kind={kind} />
      ) : (
        <circle
          r="12"
          fill={coin ? "#fff094" : "#ccd1da"}
          stroke="#717682"
          strokeWidth="2"
        />
      )}
    </svg>
  );
}
