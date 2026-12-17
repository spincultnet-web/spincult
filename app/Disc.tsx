import { Money } from "./Money";
import { Die } from "./Die";
import { Magic } from "./Magic";
import { Roulette } from "./Roulette";
import { Coin } from "./Coin";
import { theme, SectorArt, Trim } from "./WheelArt";
import { palette, type Entry } from "./model";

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
  const style = theme(kind);
  const radial = !!style || n >= 10 || label.length > 9;
  const rows = kind === "activity-wheel" ? label.split(" ") : lines(label);
  const radius = style?.radius ?? (radial ? 121 : n === 2 ? 95 : 125);
  const font = style
    ? "font" in style && typeof style.font === "number"
      ? style.font
      : Math.min(
          kind === "activity-wheel" || kind === "food-wheel" ? 18 : 16,
          (kind === "movie-wheel" ? 118 : kind === "food-wheel" ? 82 : 92) /
            (Math.max(...rows.map((l) => l.length)) * 0.72),
        )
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
      transform={`translate(0 -${radius}) rotate(${radial ? 90 : 0})`}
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
// Keep the outer number upright at the pointer. The name runs inward
// through the wider part of the wedge, with a matching key for long names.
function NumberedLabel({
  entry,
  index,
  count,
}: {
  entry: Entry;
  index: number;
  count: number;
}) {
  const chars = Array.from(entry.label);
  const name =
    chars.length > 12 ? chars.slice(0, 11).join("") + "…" : entry.label;
  const size = Math.min(10, 560 / count, 70 / Math.min(12, chars.length));
  const numberSize = Math.min(11, 780 / count);
  const numberScale = Math.min(
    1,
    1400 / (count * numberSize * String(index + 1).length),
  );
  return (
    <g fontWeight="bold" textAnchor="middle">
      <title>{entry.label}</title>
      <text
        y="-180"
        fontSize={numberSize}
        transform={`scale(${numberScale} 1)`}
      >
        {index + 1}
      </text>
      <text
        transform="translate(0 -138) rotate(90)"
        y={size * 0.34}
        fontSize={size}
        direction="ltr"
      >
        {name}
      </text>
    </g>
  );
}

export function Disc({ kind, items }: { kind: string; items: Entry[] }) {
  if (kind === "money-wheel") return <Money items={items} />;
  if (kind === "dice-roller") return <Die items={items} />;
  if (kind === "magic-8-ball") return <Magic items={items} />;
  if (kind === "roulette-wheel") return <Roulette items={items} />;
  if (kind === "coin-flip") return <Coin items={items} />;
  const style = theme(kind);
  const rim = style?.edge ?? "white";
  const n = items.length,
    step = 360 / n;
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
          : palette[color];
        return (
          <g key={i} transform={`rotate(${i * step})`}>
            <path
              d={`M0 0 L0 -196 A196 196 0 0 1 ${x} ${y} Z`}
              fill={fill}
              stroke={style?.line ?? (kind === "custom-wheel" ? "#0004" : fill)}
              strokeWidth={style || kind === "custom-wheel" ? 1 : 0.42}
            />
            <g transform={`rotate(${step / 2})`} fill={style?.ink ?? "#08090b"}>
              {style && (
                <SectorArt kind={kind} label={label} offset={i * step} />
              )}
              {kind === "custom-wheel" && n > 24 ? (
                <NumberedLabel entry={items[i]} index={i} count={n} />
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
        <circle r="12" fill="#ccd1da" stroke="#717682" strokeWidth="2" />
      )}
    </svg>
  );
}
