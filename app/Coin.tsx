import { useId } from "react";
import type { Entry } from "./model";

const ink = "#552904",
  light = "#fff3ac",
  bronze = "#96520c";

function Liberty({ metal }: { metal: string }) {
  return (
    <g
      transform="translate(0 -79) scale(.93)"
      stroke={ink}
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill={metal}
    >
      {/* Radiant crown and gathered hair */}
      <path d="M-23-14L-48-27L-19-23L-33-46L-9-29L-10-51L1-31L14-49L11-27L37-41L20-18L49-21L23-8L49-2L18 2Z" />
      <path
        fill={bronze}
        d="M-24-11C-27-39 24-37 28-12C47-19 48 10 34 12C38 23 25 31 16 22L3 7Z"
      />
      <path d="M-25-14L-26-6L-24-3L-32 8L-25 9L-26 13L-23 15L-25 17L-23 19Q-25 26-18 25L-9 24Q-7 32-19 39L-28 43H35Q12 30 17 10C29-11 0-35-25-14Z" />
      <path
        fill={bronze}
        d="M-23-17Q-5-23 7-14C13-10 15-1 25 1L21 15Q4 14 2 1Q-9-3-10-15Q-18-11-23-17Z"
      />
      <path d="M-27-18Q-2-34 25-11L22-4Q-2-24-26-11Z" />
      <path
        fill="none"
        strokeWidth="1.7"
        d="M-23-6Q-18-9-12-5M-22-3L-15-1L-21 0ZM-25 8L-22 7M-25 14L-19 14M-9 24Q0 21 3 15M-13 36Q10 35 14 22M-23 42Q3 41 16 29M0 42L19 33M13 42L23 36"
      />
      <path
        stroke={light}
        strokeWidth="1.6"
        fill="none"
        d="M-6-12Q-3-3 7-1Q9 9 20 10M1-11Q9-6 10 0Q15 6 22 6M30-8Q39-10 38 1Q36 9 29 7Q25 4 31-1M31 13Q29 19 23 18"
      />
      {[-20, -12, -4, 4, 12, 20].map((x) => (
        <circle
          key={x}
          cx={x}
          cy={-21 + x * x * 0.018 + x * 0.16}
          r="1.55"
          stroke="none"
          fill={ink}
        />
      ))}
      <circle cx="3" cy="6" r="3" />
    </g>
  );
}

function Eagle({ metal }: { metal: string }) {
  return (
    <g
      transform="translate(0 -79) scale(.86 1)"
      fill={metal}
      stroke={ink}
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {[1, -1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d="M5-5Q17-33 41-29Q65-26 91-38Q86-28 69-22L90-25Q83-16 60-10L84-13Q76-4 53 0L75-2Q66 7 45 9L64 10Q54 18 36 17L51 21Q43 27 21 22L8 16Z" />
          <path
            fill="none"
            d="M69-22L43-16M60-10L39-9M53 0L35-2M45 9L29 5M36 17L23 11"
          />
          <path d="M9-2Q22-27 49-21L41-16L45-14L36-10L39-7L30-4L33 0L25 1L26 6L16 5" />
          <path
            d="M7 16Q17 33 33 31M26 30L29 35M22 29L22 34"
            fill="none"
            strokeWidth="3"
          />
        </g>
      ))}
      <path d="M-5 15L-20 39L-10 38L-8 43L0 40L8 43L10 38L20 39L5 15Z" />
      <path d="M-5 36L-2 23M5 36L2 23" />
      <path d="M-14-4Q0 0 14-4Q17 18 0 29Q-17 18-14-4Z" />
      <path d="M-10 5H10M-6 8V17M0 8V22M6 8V17" strokeWidth="2.6" />
      <path
        fill={light}
        d="M-13-5L-5-17L-14-19L-19-15Q-20-26-11-25Q-4-34 6-26L14-24L9-21L15-17L10-16L16-6L7-9L6-4L0-8L-4-4L-6-8Z"
      />
      <path strokeWidth="2.7" d="M-9-23L-5-22" />
    </g>
  );
}

export function Coin({ items }: { items: Entry[] }) {
  const id = useId();
  const metal = `url(#${id}-gold)`;
  return (
    <svg
      viewBox="-200 -200 400 400"
      aria-hidden="true"
      fontFamily="Georgia,serif"
      fontWeight="bold"
      textAnchor="middle"
    >
      <defs>
        <linearGradient id={id + "-gold"} x2="95%" y2="65%">
          {[
            "#98540d",
            "#ffe481",
            "#fff7b2",
            "#d99420",
            "#fff098",
            "#b36b10",
          ].map((color, i) => (
            <stop key={color} offset={i / 5} stopColor={color} />
          ))}
        </linearGradient>
        {[
          ["#d59927", "#ffe888", "#f7c955", "#ffea89"],
          ["#ae5e0d", "#f0ab2e", "#d88616", "#ffc85b"],
        ].map((colors, i) => (
          <linearGradient key={i} id={id + "-" + i} x2="90%" y2="38%">
            {colors.map((color, j) => (
              <stop key={color} offset={j / 3} stopColor={color} />
            ))}
          </linearGradient>
        ))}
      </defs>
      <circle r="198" fill={metal} stroke={light} strokeWidth="2" />
      <circle
        r="191"
        stroke={ink}
        strokeWidth="9"
        strokeDasharray="2 2"
        pathLength="560"
        fill="none"
      />
      <circle r="184" stroke={ink} strokeWidth="2" fill="none" />
      {items.map(({ label }, i) => (
        <g key={label} transform={`rotate(${90 + 180 * i})`}>
          <path
            d="M-181 0A181 181 0 0 1 181 0Z"
            fill={`url(#${id}-${i})`}
            stroke={ink}
            strokeWidth="2"
          />
          <path
            d="M-173-4A173 173 0 0 1 173-4"
            fill="none"
            stroke={bronze}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray=".1 6"
          />
          <path d="M-166-3H166" stroke={light} strokeWidth="1.5" />
          <text
            y="-134"
            letterSpacing="3"
            fontSize="30"
            fill={ink}
            stroke={light}
            strokeWidth="1.8"
            paintOrder="stroke"
          >
            {label}
          </text>
          {[-79, -66, -53, -40, 40, 53, 66, 79].map((a) => (
            <path
              key={a}
              transform={`rotate(${a}) translate(0 -150)`}
              d="M0-9L2.4-3L9-3L4 1L5.5 8L0 4L-5.5 8L-4 1L-9-3L-2.4-3Z"
              fill={metal}
              stroke={ink}
              strokeWidth="1.4"
            />
          ))}
          {label === "HEADS" ? (
            <Liberty metal={metal} />
          ) : (
            <Eagle metal={metal} />
          )}
          <text x="90" y="-12" fontSize="17" letterSpacing="2" fill={ink}>
            2026
          </text>
          <text x="-90" y="-12" fontSize="14" letterSpacing="2" fill={ink}>
            SPINCULT
          </text>
        </g>
      ))}
      <g transform="rotate(90)">
        <circle r="30" fill={metal} stroke={ink} strokeWidth="2" />
        <circle r="24" fill={ink} stroke={light} strokeWidth="1.5" />
        <text y="13" fill={metal} fontSize="39">
          S
        </text>
      </g>
    </svg>
  );
}
