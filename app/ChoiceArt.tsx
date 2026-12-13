const gold = "#ffcf64",
  night = "#17182b",
  cream = "#fff4d6";
export const decision = {
  colors: ["#08794f", "#bd273b"],
  ink: "#fff",
  edge: gold,
  line: "#ffda89",
  radius: 101,
  font: 27,
};
export const party = {
  colors: ["#92e2ff", "#ff7854"],
  ink: night,
  edge: cream,
  line: cream,
  radius: 92,
  font: 20,
};

export function ChoiceMark({ yes, offset }: { yes: boolean; offset: number }) {
  return (
    <g transform="translate(0 -156)">
      <g
        style={{
          transform:
            "rotate(calc(var(--counter-turn, 0deg) - " + offset + "deg))",
        }}
      >
        <circle r="23" fill="#0002" stroke="#fff6" strokeWidth="1.5" />
        <path
          d={yes ? "M-13 0L-4 9L13 -10" : "M-10 -10L10 10M10 -10L-10 10"}
          stroke="white"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
    </g>
  );
}
export function QuestionHub() {
  return (
    <>
      <circle r="191" stroke={night} strokeWidth="4" fill="none" />
      <circle r="188" stroke={gold} strokeWidth="2" fill="none" />
      <g
        style={{
          transform: "rotate(calc(var(--counter-turn, 0deg) + 22.5deg))",
        }}
      >
        <circle r="43" fill={night} stroke={gold} strokeWidth="4" />
        <circle r="36" fill="none" stroke={gold} strokeWidth="1" />
        <path
          d="M-12 -11C-12 -27 13 -27 13 -11C13 -1 0 -3 0 7"
          fill="none"
          stroke={gold}
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cy="20" r="4.8" fill={gold} />
      </g>
    </>
  );
}

export function PartyFace({ angel }: { angel: boolean }) {
  return (
    <g
      transform="translate(0 -150)"
      stroke={night}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      {angel ? (
        <g fill="white">
          <path d="M-16 0Q-25 1-32-7Q-34 2-29 5Q-32 10-25 12Q-25 17-17 16L-11 10Z" />
          <path d="M16 0Q25 1 32-7Q34 2 29 5Q32 10 25 12Q25 17 17 16L11 10Z" />
        </g>
      ) : (
        <path
          fill="#862042"
          d="M-6-15Q-19-15-23-25Q-26-8-16-3H16Q26-8 23-25Q19-15 6-15Z"
        />
      )}
      <circle r="20" fill={angel ? "#ffdb85" : "#ee3651"} />
      {angel ? (
        <>
          <ellipse cy="-23" rx="17" ry="5.6" strokeWidth="6.5" />
          <ellipse cy="-23" rx="17" ry="5.6" strokeWidth="3" stroke="#ffda3d" />
          <path d="M-12 0q4-6 8 0M4 0q4-6 8 0M-6 7Q0 14 6 7" />
          <path d="M-14 5h3M11 5h3" stroke="#fa8266" strokeWidth="3" />
        </>
      ) : (
        <>
          <path d="M-13-7L-4-3M13-7L4-3" strokeWidth="3" />
          <ellipse cx="-8" cy="0" rx="2.3" ry="3" fill={night} />
          <ellipse cx="8" cy="0" rx="2.3" ry="3" fill={night} />
          <path fill="white" d="M-9 7Q1 10 10 5Q2 19-9 7Z" strokeWidth="1.6" />
        </>
      )}
    </g>
  );
}
function Mask({ happy }: { happy: boolean }) {
  return (
    <g
      transform={
        happy ? "translate(-12 -5) rotate(-18)" : "translate(12 5) rotate(18)"
      }
    >
      <path
        d="M-17-18Q0-11 17-18C17 3 14 16 0 20C-14 16-17 3-17-18Z"
        fill={happy ? party.colors[0] : party.colors[1]}
        stroke={night}
        strokeWidth="2"
      />
      <path
        d="M-13-7Q-7-10-3-3Q-10 0-13-7M13-7Q7-10 3-3Q10 0 13-7"
        fill={night}
      />
      <path
        d={happy ? "M-8 3Q0 8 8 3Q0 20-8 3" : "M-8 12Q0-3 8 12Q0 7-8 12"}
        fill={night}
      />
    </g>
  );
}
export function TheatreHub() {
  return (
    <>
      <circle r="187" fill="none" stroke={night} strokeWidth="14" />
      {Array.from({ length: 32 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 11.25}) translate(0 -187)`}
          fill={i % 2 ? cream : gold}
          d="M0-5L1.5-1.5L5 0L1.5 1.5L0 5L-1.5 1.5L-5 0L-1.5-1.5Z"
        />
      ))}
      <circle r="43" fill={night} stroke={cream} strokeWidth="3" />
      <Mask happy />
      <Mask happy={false} />
    </>
  );
}
