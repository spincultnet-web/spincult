import { useId } from "react";
import type { Entry } from "./model";

const shades = [
  ["#101338", "#183475", "#10204d"],
  ["#23104b", "#63319d", "#351760"],
  ["#0f123b", "#333597", "#1b205b"],
  ["#271453", "#522b99", "#281452"],
];
const silver = [
  "#8089bd",
  "#f4fbff",
  "#8d97cf",
  "#ffffff",
  "#9da5d5",
  "#edefFF",
  "#7883b9",
];
const breaks: Record<string, string[]> = {
  "WITHOUT A DOUBT": ["WITHOUT", "A DOUBT"],
  "SIGNS POINT TO YES": ["SIGNS POINT", "TO YES"],
  "MOST LIKELY": ["MOST", "LIKELY"],
  "VERY DOUBTFUL": ["VERY", "DOUBTFUL"],
  "DON'T COUNT ON IT": ["DON'T", "COUNT ON IT"],
  "MY SOURCES SAY NO": ["MY SOURCES", "SAY NO"],
};

function Moon({ phase }: { phase: number }) {
  // Trace the illuminated portion from the outer limb to the terminator.
  const fraction = Math.cos(phase * 2 * Math.PI);
  return (
    <g transform={phase > 0.5 ? "scale(-1 1)" : undefined}>
      <circle r="7" stroke="#cddaff" strokeWidth=".85" fill="#121434" />
      <path
        d={`M0-7A7 7 0 0 1 0 7A${7 * Math.abs(fraction)} 7 0 0 ${fraction < 0 ? 1 : 0} 0-7Z`}
        fill="#eef5ff"
      />
    </g>
  );
}
const constellations = [
  [
    [-18, 1],
    [-9, -4],
    [0, 2],
    [9, 0],
    [16, 5],
  ],
  [
    [-17, -3],
    [-9, 3],
    [2, -3],
    [10, 4],
    [17, -2],
  ],
  [
    [-17, 4],
    [-8, 2],
    [-1, -5],
    [6, -1],
    [16, -4],
  ],
];
function Sky({ index, count }: { index: number; count: number }) {
  const stars = constellations[index % constellations.length];
  return (
    <g fill="#eaf4ff">
      <g transform="translate(0 -184)">
        <Moon phase={index / count} />
        <path d="M-23 0l4-1 1-4 1 4 4 1-4 1-1 4-1-4ZM13 0l4-1 1-4 1 4 4 1-4 1-1 4-1-4Z" />
      </g>
      <g transform={`rotate(${180 / count}) translate(0 -184)`}>
        <polyline
          points={stars.map((p) => p.join(",")).join(" ")}
          fill="none"
          stroke="#95a7ff"
          strokeWidth=".8"
        />
        {stars.map(([cx, cy], i) => (
          <circle key={cx} cx={cx} cy={cy} r={i % 2 ? 1.2 : 1.75} />
        ))}
      </g>
    </g>
  );
}

export function Magic({ items }: { items: Entry[] }) {
  const id = useId();
  const step = 360 / items.length;
  const angle = (step * Math.PI) / 180;
  const sector = `M0 0V-172A172 172 0 0 1 ${172 * Math.sin(angle)} ${-172 * Math.cos(angle)}Z`;
  const metal = `url(#${id}-silver)`;
  return (
    <svg viewBox="-200 -200 400 400" aria-hidden="true">
      <defs>
        <linearGradient id={id + "-silver"} x2="95%" y2="68%">
          {silver.map((color, i) => (
            <stop key={i} offset={i / (silver.length - 1)} stopColor={color} />
          ))}
        </linearGradient>
        {shades.map((colors, i) => (
          <radialGradient
            key={i}
            id={id + "-" + i}
            gradientUnits="userSpaceOnUse"
            cx="0"
            cy="0"
            r="172"
          >
            {colors.map((color, j) => (
              <stop key={color} offset={[0.3, 0.81, 1][j]} stopColor={color} />
            ))}
          </radialGradient>
        ))}
      </defs>
      <circle r="196" fill="#0c1031" stroke={metal} strokeWidth="6" />
      {items.map(({ label }, i) => {
        const rows = breaks[label] ?? [label];
        return (
          <g key={label} transform={`rotate(${step * i})`}>
            <path
              d={sector}
              fill={`url(#${id}-${i % shades.length})`}
              stroke="#c5cdf6"
              strokeWidth=".85"
            />
            <g transform={`rotate(${step / 2})`}>
              <Sky index={i} count={items.length} />
              <text
                transform="translate(0 -115) rotate(90)"
                fontWeight="bold"
                fontSize={rows.length > 1 ? 14 : label.length > 8 ? 15 : 18}
                textAnchor="middle"
                fill="white"
              >
                {rows.map((row, j) => (
                  <tspan
                    key={j}
                    x="0"
                    y={5 + (j - (rows.length - 1) / 2) * 15}
                    textLength={row.length >= 10 ? 100 : undefined}
                    lengthAdjust="spacingAndGlyphs"
                  >
                    {row}
                  </tspan>
                ))}
              </text>
            </g>
          </g>
        );
      })}
      <circle r="172" fill="none" stroke={metal} strokeWidth="2.7" />
      <circle r="191.5" fill="none" stroke="#8c88ef" strokeWidth=".7" />
    </svg>
  );
}
