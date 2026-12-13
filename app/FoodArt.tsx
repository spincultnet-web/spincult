import type { ReactNode } from "react";

export const food = {
  colors: ["#ff856c", "#ffdc75", "#a6df94", "#ffb65c"],
  ink: "#3a2019",
  edge: "#fff1cf",
  line: "#fff1cf",
  radius: 101,
};
const cream = "#fff4d4",
  tomato = "#ef4931",
  green = "#64b947",
  gold = "#ffba35",
  bread = "#efa24b",
  brown = "#904027";
function Bowl() {
  return <path fill={tomato} d="M2 12H30Q28 24 19 25V27H13V25Q4 24 2 12Z" />;
}
const dishes: Record<string, ReactNode> = {
  PIZZA: (
    <>
      <path fill={gold} d="M3 8Q16-1 29 8L16 30Z" />
      <path fill={bread} d="M2 8Q16-3 30 8L28 12Q16 4 4 12Z" />
      <g fill={tomato}>
        <circle cx="12" cy="13" r="2.6" />
        <circle cx="20" cy="15" r="2.5" />
        <circle cx="15" cy="21" r="2" />
      </g>
    </>
  ),
  BURGER: (
    <>
      <path
        fill={bread}
        d="M2 13C2-1 30-1 30 13ZM3 21H29Q29 28 23 28H9Q3 28 3 21Z"
      />
      <path d="M10 9h1m4-2h1m5 2h1" />
      <rect x="2" y="16" width="28" height="6" rx="3" fill={brown} />
      <path fill={gold} d="M4 16h24l-8 5-6-4H4Z" />
      <path fill={green} d="M3 13H29Q31 18 25 16T16 16T7 16Q0 18 3 13Z" />
    </>
  ),
  KEBAB: (
    <>
      <path d="M2 30L30 2" strokeWidth="2.8" />
      <g transform="rotate(45 16 16)">
        <rect x="10" y="3" width="12" height="8" rx="2" fill={tomato} />
        <path fill={green} d="M8 11H24L22 15H10Z" />
        <rect x="9" y="15" width="14" height="9" rx="2" fill={brown} />
        <path fill={gold} d="M10 24H22V28H10Z" />
      </g>
    </>
  ),
  SUSHI: (
    <>
      <path fill="#253b33" d="M3 12V21C3 33 29 33 29 21V12Z" />
      <ellipse cx="16" cy="12" rx="13" ry="9" fill={cream} strokeWidth="2.8" />
      <ellipse cx="16" cy="12" rx="6" ry="4" fill="#ff7450" />
      <path d="M8 22v2m4-1v3" stroke={cream} />
    </>
  ),
  PASTA: (
    <>
      <ellipse cx="16" cy="20" rx="15" ry="9" fill={cream} />
      <path fill={gold} d="M5 20Q5 7 16 7T27 20Q17 29 5 20Z" />
      <path d="M9 19Q12 10 23 17M12 22Q14 15 23 20M9 14Q16 12 20 22" />
      <path fill={tomato} d="M7 13Q7 6 16 6T25 13L20 12L17 15L13 12Z" />
      <path fill={green} d="M15 8Q15 1 23 2Q22 9 15 8Z" />
    </>
  ),
  STEAK: (
    <>
      <path
        fill="#b84a36"
        strokeWidth="2"
        d="M5 26C-3 17 10 16 11 10C14-2 32 2 30 15C28 25 12 34 5 26Z"
      />
      <circle cx="21" cy="11" r="4" fill={cream} />
      <path d="M7 21l5 5m-2-9l7 7m-4-10l8 8" strokeWidth="2.4" />
    </>
  ),
  SALAD: (
    <>
      <path fill={green} d="M5 15Q-2 5 7 7Q9-2 16 7Q24-2 24 7Q34 5 27 15Z" />
      <circle cx="10" cy="11" r="4" fill={tomato} />
      <path d="M17 12l5-4" />
      <Bowl />
    </>
  ),
  TACOS: (
    <>
      <path
        fill={green}
        d="M2 20Q0 12 6 12Q5 5 12 7Q16 1 20 7Q28 4 28 13L30 20Z"
      />
      <circle cx="11" cy="11" r="3" fill={tomato} />
      <path fill={gold} d="M2 25C2 4 30 4 30 25Z" />
      <path d="M8 21h1m4-5h1m4 5h1m3-4h1" />
    </>
  ),
  "HOT DOG": (
    <g transform="rotate(-40 16 16)">
      <rect x="1" y="7" width="30" height="18" rx="8" fill={bread} />
      <rect x="0" y="11" width="32" height="10" rx="5" fill="#c33d29" />
      <path
        stroke={gold}
        strokeWidth="2.5"
        d="M5 16Q8 10 11 16T17 16T23 16T27 16"
      />
    </g>
  ),
  CHICKEN: (
    <>
      <path fill={cream} d="M18 18L9 28Q5 33 5 27Q-2 26 4 22L14 14Z" />
      <path fill="#d9782e" d="M10 17C12 10 15 1 23 3C32 5 33 16 23 20L15 22Z" />
      <path d="M17 11Q18 8 22 8" stroke={cream} strokeWidth="2.8" />
    </>
  ),
  RAMEN: (
    <>
      <path d="M12 13L25 1M16 13L31 5" strokeWidth="2.4" />
      <Bowl />
      <path d="M7 13v5q0 3 3 3v-8m3 0v5" stroke={gold} strokeWidth="2" />
      <path d="M4 9Q8 7 5 3M10 9Q14 7 11 3" />
    </>
  ),
  BBQ: (
    <>
      <path d="M10 29l5-10m7 10l-5-10M9 25h13" strokeWidth="2.5" />
      <path fill={tomato} d="M8 13Q5 9 11 5L13 10Q18 6 16 1Q25 6 23 13Z" />
      <path fill="#48403c" d="M2 12H30C27 26 5 26 2 12Z" />
      <path d="M2 12H30" strokeWidth="3" />
      <circle cx="22" cy="28" r="3" fill={cream} />
    </>
  ),
};
export function Dish({ label }: { label: string }) {
  return (
    <g
      transform="translate(-22 -185) scale(1.375)"
      fill="none"
      stroke={food.ink}
      strokeWidth="1.65"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {dishes[label]}
    </g>
  );
}
export function TableSetting() {
  return (
    <>
      <circle r="43" fill={food.ink} stroke={cream} strokeWidth="3" />
      <circle r="20" fill={cream} />
      <circle r="15" fill="none" stroke="#dc9855" strokeWidth="1.5" />
      <g
        fill="none"
        stroke={cream}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      >
        <path d="M-31-16V-6Q-27 0-23-6V-16M-27-16V17" />
        <path fill={cream} d="M28 17V-16Q22-12 24 2H28" />
      </g>
    </>
  );
}
