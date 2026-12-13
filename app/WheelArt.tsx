import {
  decision,
  party,
  ChoiceMark,
  PartyFace,
  QuestionHub,
  TheatreHub,
} from "./ChoiceArt";
import { Dish, food, TableSetting } from "./FoodArt";
const movie = {
  colors: ["#b61e37", "#241a27"],
  ink: "#fff4d6",
  edge: "#ffce70",
  line: "#f2bb6a",
  radius: 116,
};
const chore = {
  colors: ["#61dfc0", "#cefff0", "#91d9ff", "#e3f8ff"],
  ink: "#073c4a",
  edge: "#e2fff9",
  line: "#ffffff",
  radius: 110,
};
const activity = {
  colors: ["#c2f751", "#f2ffd2", "#ff974f", "#ffe1ac"],
  ink: "#19281d",
  edge: "#efffc8",
  line: "#ffffff",
  radius: 97,
};
const zodiac = {
  colors: ["#241850", "#483285", "#19245a", "#373171"],
  ink: "#fff4dc",
  edge: "#f6ce86",
  line: "#b9996b",
  radius: 110,
};
export function theme(kind: string) {
  switch (kind) {
    case "yes-no-wheel":
      return decision;
    case "truth-or-dare":
      return party;
    case "food-wheel":
      return food;
    case "activity-wheel":
      return activity;
    case "movie-wheel":
      return movie;
    case "chore-wheel":
      return chore;
    case "zodiac-wheel":
      return zodiac;
  }
}

// Paths use a 24-unit square. Key the illustrations by choice to preserve their meaning if reordered.
const chores: Record<string, string> = {
  DISHES: "M2 9h20q-1 9-10 9T2 9M6 21h12M6 5h12",
  VACUUM: "M3 19h15l2 3H2zM10 19l7-16h4M9 15h6",
  DUST: "M4 21l8-8M9 10l7-7 6 6-7 7zM14 5l3 3M18 13l-3-3",
  LAUNDRY:
    "M4 2h16v20H4zM4 7h16M7 4.5h2M12 10a4.5 4.5 0 1 1 0 9 4.5 4.5 0 1 1 0-9",
  MOP: "M12 2v12M8 14h8l4 7H4zM10 21l1-3M14 21l-1-3",
  "TAKE A BREAK":
    "M3 8h14v6q0 6-7 6t-7-6zM17 9h2a3 3 0 0 1 0 6h-2M7 2v3M12 2v3",
  "TIDY UP": "M3 9h18v12H3zM2 9V5h20v4M9 13h6",
  RECYCLING:
    "M6 10l5-8 5 8M11 9l5 1 1-5M18 13l4 7h-9M16 17l-3 3 3 3M9 20H2l4-7M2 14l4-1 1 4",
  "WATER PLANTS": "M7 14h10l-2 8H9zM12 14V9Q3 10 3 2q9 0 9 7 0-6 9-6 0 8-9 8",
  "MAKE BED": "M2 20V4M2 16h20v4M2 10h17q3 0 3 3v3M5 10V7h5v3",
  TRASH: "M3 6h18M9 6V3h6v3M5 6l1 16h12l1-16M10 10v8M14 10v8",
  "WIPE TABLE": "M2 12h20v4H2zM5 16v6M19 16v6M7 3v6M4 6h6M16 6v3M14.5 7.5h3",
};
const signs: Record<string, string> = {
  ARIES: "M12 22V10C12-3-3 4 5 11M12 10C12-3 27 4 19 11",
  TAURUS: "M2 2Q12 16 22 2M12 9a6.5 6.5 0 1 1 0 13 6.5 6.5 0 1 1 0-13",
  GEMINI: "M4 2Q12 6 20 2M4 22Q12 18 20 22M8 4v16M16 4v16",
  CANCER:
    "M21 5Q8 0 3 9a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M3 19q13 5 18-4a3.5 3.5 0 1 0-7 0 3.5 3.5 0 1 0 7 0",
  LEO: "M9 15a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0C9 10 3 2 13 2c12 0-6 26 9 17",
  VIRGO:
    "M2 5q3-5 3 2v11M5 7q5-8 5 0v11M10 7q5-8 5 0v7q0 6 7 7M14 22q10-6 7-14-2-3-6 4",
  LIBRA: "M2 20h20M2 15h7a6 6 0 1 1 6 0h7",
  SCORPIO:
    "M2 5q3-5 3 2v11M5 7q5-8 5 0v11M10 7q5-8 5 0v8q0 4 7 4M19 16l3 3-3 3",
  SAGITTARIUS: "M3 21L21 3H11M21 3v10M5 11l8 8",
  CAPRICORN: "M2 6q4-8 6 1l2 10Q12-2 16 4q3 5-2 13l-4 5M14 17q8 6 8-1t-8 1",
  AQUARIUS: "M2 10l5-4 2 4 5-4 2 4 6-4M2 18l5-4 2 4 5-4 2 4 6-4",
  PISCES: "M4 2q11 10 0 20M20 2q-11 10 0 20M2 12h20",
};
const movements: Record<string, { head?: [number, number]; path: string }> = {
  WALKING: {
    head: [14, 3],
    path: "M13 7L10 14L5 22M10 14L16 17L18 22M5 13L8 8L13 7L16 12H20",
  },
  RUNNING: {
    head: [17, 3],
    path: "M4 10L10 6L14 7L18 12L22 9M14 7L9 14L16 16L19 22M9 14L6 18L1 16",
  },
  CYCLING: {
    head: [15, 3],
    path: "M5 13a4.5 4.5 0 1 0 0 9 4.5 4.5 0 1 0 0-9M19 13a4.5 4.5 0 1 0 0 9 4.5 4.5 0 1 0 0-9M12 6L7 11L13 14L11 20M12 6L16 10H20",
  },
  SWIMMING: {
    head: [18, 10],
    path: "M2 14L13 10L8 4L3 7M1 16Q4 19 7 16Q10 19 13 16Q16 19 19 16L23 18M1 21Q4 24 7 21Q10 24 13 21Q16 24 19 21L23 23",
  },
  STRENGTH: {
    head: [12, 8],
    path: "M1 4H23M2 2V6M5 1V7M19 1V7M22 2V6M7 4L8 11L12 12L16 11L17 4M12 12V16M7 23L8 17L12 16L16 17L17 23",
  },
  YOGA: {
    head: [12, 3],
    path: "M12 7V14M2 14L6 13L9 8L12 7L15 8L18 13L22 14M12 17Q1 12 3 19Q5 23 14 20L19 18M12 17Q23 12 21 19Q19 23 10 20L5 18",
  },
  STRETCHING: {
    head: [13, 4],
    path: "M4 22L10 14L13 22H22M10 14L9 7L19 10L22 15M9 7Q5 1 10 1H18",
  },
  "REST DAY": {
    path: "M19 16A10 10 0 0 1 8 3A10 10 0 1 0 19 16ZM14 3H21L14 10H21",
  },
};
function Movement({ label }: { label: string }) {
  const { head, path } = movements[label];
  return (
    <g
      transform="translate(-19 -183) scale(1.58)"
      stroke={activity.ink}
      fill="none"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {head && (
        <circle
          cx={head[0]}
          cy={head[1]}
          r="2.35"
          stroke="none"
          fill={activity.ink}
        />
      )}
      <path d={path} />
    </g>
  );
}
export function SectorArt({
  kind,
  label,
  offset,
}: {
  kind: string;
  label: string;
  offset: number;
}) {
  if (kind === "yes-no-wheel")
    return <ChoiceMark offset={offset} yes={label === "YES"} />;
  if (kind === "truth-or-dare") return <PartyFace angel={label === "TRUTH"} />;
  if (kind === "food-wheel") return <Dish label={label} />;
  if (kind === "movie-wheel") return null;
  if (kind === "activity-wheel") return <Movement label={label} />;
  const sky = kind === "zodiac-wheel";
  return (
    <g
      transform="translate(-12 -181)"
      fill="none"
      stroke={sky ? zodiac.edge : chore.ink}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={(sky ? signs : chores)[label]} />
      {sky && (
        <g fill={zodiac.edge} stroke="none">
          <circle cx="-13" cy="5" r="1.25" />
          <circle cx="37" cy="16" r="1.6" />
          <circle cx="41" cy="9" r=".8" />
        </g>
      )}
    </g>
  );
}
export function Trim({ kind }: { kind: string }) {
  if (kind === "yes-no-wheel") return <QuestionHub />;
  if (kind === "truth-or-dare") return <TheatreHub />;
  if (kind === "food-wheel") return <TableSetting />;
  if (kind === "movie-wheel")
    return (
      <>
        <circle r="188" fill="none" stroke="#351823" strokeWidth="14" />
        {Array.from({ length: 60 }, (_, i) => (
          <circle
            key={i}
            transform={`rotate(${i * 6})`}
            cy="-188"
            r="3.6"
            fill="#ffe5a0"
          />
        ))}
        <circle r="39" fill="#221721" stroke={movie.edge} strokeWidth="3" />
        <circle r="32" fill={movie.edge} />
        {[0, 72, 144, 216, 288].map((a) => (
          <circle
            key={a}
            transform={`rotate(${a})`}
            cy="-19"
            r="8"
            fill="#221721"
          />
        ))}
        <circle r="5" fill="#221721" />
      </>
    );
  if (kind === "activity-wheel")
    return (
      <>
        <circle r="37" fill={activity.ink} stroke="white" strokeWidth="3" />
        <g
          stroke={activity.colors[0]}
          strokeWidth="5"
          strokeLinecap="round"
          transform="rotate(-30)"
        >
          <path d="M-25 0H25M-15 -13V13M15 -13V13M-21 -8V8M21 -8V8" />
        </g>
      </>
    );
  if (kind === "chore-wheel")
    return (
      <>
        <circle r="34" fill={chore.ink} stroke="white" strokeWidth="4" />
        <path
          d="M-15 0l10 10 21-22"
          stroke={chore.colors[0]}
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </>
    );
  return (
    <>
      <circle r="188" fill="none" stroke={zodiac.edge} />
      <circle r="37" fill="#171438" stroke={zodiac.edge} strokeWidth="2" />
      <path
        fill={zodiac.edge}
        d="M0-29L5-10L17-17L10-5L29 0L10 5L17 17L5 10L0 29L-5 10L-17 17L-10 5L-29 0L-10-5L-17-17L-5-10Z"
      />
      <circle r="6" fill="#241850" />
    </>
  );
}
