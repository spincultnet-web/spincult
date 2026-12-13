import { useId } from "react";
import type { Entry } from "./model";

const finishes = {
  green: [
    "#003824",
    "#008650",
    "#004d30",
    "#002015",
    "#028150",
    "#00a964",
    "#005a34",
  ],
  red: [
    "#580815",
    "#be1026",
    "#720717",
    "#41040b",
    "#bc0d20",
    "#e4222f",
    "#850914",
  ],
  black: [
    "#040407",
    "#252329",
    "#0d0b10",
    "#030305",
    "#141318",
    "#29282e",
    "#09080b",
  ],
};
const stops = [0, 0.18, 0.36, 0.405, 0.42, 0.8, 1];
const brass = [
  "#8f520e",
  "#ffdb76",
  "#fff2b0",
  "#bd771e",
  "#ffe588",
  "#a86714",
  "#ffdf7b",
];

export function Roulette({ items }: { items: Entry[] }) {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;
  const gold = paint("brass");
  const step = 360 / items.length;
  const angle = (step * Math.PI) / 180;
  const sector = `M0 0V-192A192 192 0 0 1 ${192 * Math.sin(angle)} ${-192 * Math.cos(angle)}Z`;
  return (
    <svg viewBox="-200 -200 400 400" aria-hidden="true">
      <defs>
        <linearGradient id={id + "-brass"} x2="95%" y2="65%">
          {brass.map((color, i) => (
            <stop key={i} offset={i / (brass.length - 1)} stopColor={color} />
          ))}
        </linearGradient>
        {Object.entries(finishes).map(([name, colors]) => (
          <radialGradient
            key={name}
            id={id + "-" + name}
            gradientUnits="userSpaceOnUse"
            cx="0"
            cy="0"
            r="192"
          >
            {colors.map((color, i) => (
              <stop
                key={i}
                offset={(124 + 68 * stops[i]) / 192}
                stopColor={color}
              />
            ))}
          </radialGradient>
        ))}
        <radialGradient id={id + "-wood"}>
          {[
            "#210e0b",
            "#431b10",
            "#763219",
            "#47170e",
            "#7c351b",
            "#351109",
            "#180806",
          ].map((color, i) => (
            <stop
              key={i}
              offset={[0, 0.42, 0.72, 0.86, 0.92, 0.975, 1][i]}
              stopColor={color}
            />
          ))}
        </radialGradient>
      </defs>
      <circle r="199" fill={gold} />
      <circle r="194" fill="#341708" stroke="#fff1a2" strokeWidth=".7" />
      {items.map(({ label }, i) => (
        <g key={label} transform={`rotate(${i * step})`}>
          <path
            d={sector}
            fill={paint(label === "0" ? "green" : i % 2 ? "red" : "black")}
          />
          <text
            transform={`rotate(${step / 2})`}
            y="-166"
            textAnchor="middle"
            fill="#fffdf3"
            fontSize="15.5"
            fontWeight="bold"
            stroke="#150907"
            strokeWidth=".8"
            paintOrder="stroke"
          >
            {label}
          </text>
        </g>
      ))}
      {/* Draw one divider per boundary so the last sector cannot cover the first. */}
      {items.map(({ label }, i) => (
        <g key={label} transform={`rotate(${i * step})`}>
          <path d="M0-192V-151" stroke="#ffd67a" strokeWidth=".85" />
          <path d="M0-153V-124" stroke="#301300" strokeWidth="3.6" />
          <rect x="-1.1" y="-153" width="2.2" height="29" fill={gold} />
        </g>
      ))}
      <g fill="none" stroke={gold}>
        <circle r="191" strokeWidth="1.5" />
        <circle r="152" strokeWidth="2" />
        <circle r="125" strokeWidth="4" />
      </g>
      <circle r="123.4" fill={paint("wood")} />
      <g fill="none" stroke={gold}>
        <circle r="111" strokeWidth="1" />
        <circle r="108" strokeWidth=".45" />
        <circle r="62" strokeWidth="2" />
        <circle r="58" strokeWidth=".55" />
      </g>
      <circle r="35" fill={gold} />
      <circle r="30" fill="#30120a" stroke="#6a350e" strokeWidth="2" />
      <circle r="20" fill={gold} />
    </svg>
  );
}
