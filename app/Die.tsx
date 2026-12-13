import { useId } from "react";
import type { Entry } from "./model";

// Opposite corners, then the middle pair. Odd faces add the center.
const pairs = [
  [-29, -29],
  [29, 29],
  [29, -29],
  [-29, 29],
  [-29, 0],
  [29, 0],
];
const chrome = [
  "#74777c",
  "#fff",
  "#aaadb1",
  "#fdfdfd",
  "#68696e",
  "#e8e8ea",
  "#929499",
];

export function Die({ items }: { items: Entry[] }) {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;
  const metal = paint("metal");
  const step = 360 / items.length;
  const angle = (step * Math.PI) / 180;
  const sector = `M0 0V-184A184 184 0 0 1 ${184 * Math.sin(angle)} ${-184 * Math.cos(angle)}Z`;
  return (
    <svg viewBox="-200 -200 400 400" aria-hidden="true">
      <defs>
        <linearGradient id={id + "-metal"} x2="95%" y2="68%">
          {chrome.map((color, i) => (
            <stop key={i} offset={i / (chrome.length - 1)} stopColor={color} />
          ))}
        </linearGradient>
        {(["black", "white"] as const).map((color) => {
          const dark = color === "black";
          return (
            <g key={color}>
              <radialGradient
                id={id + "-" + color}
                gradientUnits="userSpaceOnUse"
                cx="0"
                cy="0"
                r="184"
              >
                <stop offset=".18" stopColor={dark ? "#050505" : "#a9a9ad"} />
                <stop offset=".41" stopColor={dark ? "#161618" : "#e6e6e7"} />
                <stop offset=".79" stopColor={dark ? "#09090a" : "#fff"} />
                <stop offset=".95" stopColor={dark ? "#242427" : "#e6e6e7"} />
                <stop offset="1" stopColor={dark ? "#080808" : "#b3b3b6"} />
              </radialGradient>
              <radialGradient
                id={id + "-" + color + "-pip"}
                cx="55%"
                cy="68%"
                r="74%"
              >
                <stop stopColor={dark ? "#222225" : "#fff"} />
                <stop offset=".63" stopColor={dark ? "#0b0b0c" : "#f0f0f2"} />
                <stop offset="1" stopColor={dark ? "#000" : "#979799"} />
              </radialGradient>
            </g>
          );
        })}
      </defs>
      <circle r="198" fill={metal} stroke="white" strokeWidth="1.5" />
      <circle r="191" fill="#141414" stroke="#262626" strokeWidth="2" />
      <circle
        r="188"
        stroke={metal}
        strokeWidth="3"
        strokeDasharray="1 1"
        pathLength="192"
        fill="none"
      />
      {items.map(({ label }, i) => {
        const value = Number(label),
          dark = i % 2 === 1;
        const pips = pairs.slice(0, value - (value % 2));
        if (value % 2) pips.push([0, 0]);
        return (
          <g key={label} transform={`rotate(${i * step})`}>
            <path
              d={sector}
              fill={paint(dark ? "black" : "white")}
              stroke="#858589"
              strokeWidth="1.4"
            />
            <g
              transform={`rotate(${step / 2}) translate(0 -121)`}
              fill={paint(dark ? "white-pip" : "black-pip")}
              stroke={metal}
              strokeWidth="1.15"
            >
              {pips.map(([x, y]) => (
                <circle
                  key={x + "," + y}
                  cx={x}
                  cy={y}
                  r={value === 1 ? 14.7 : 11}
                />
              ))}
            </g>
          </g>
        );
      })}
      <circle r="183" stroke={metal} strokeWidth="3" fill="none" />
      <circle r="45" fill={metal} stroke="#171717" strokeWidth="2" />
      <circle r="38" fill={paint("black-pip")} />
      {/* Spincult's eight-spoke mark keeps the hub distinct from the pips. */}
      <g stroke={metal} fill="none" strokeWidth="3.6">
        <circle r="26" />
        <path d="M0-26V26M-26 0H26M-18.38-18.38L18.38 18.38M-18.38 18.38L18.38-18.38" />
      </g>
    </svg>
  );
}
