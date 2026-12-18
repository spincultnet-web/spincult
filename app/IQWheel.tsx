"use client";
import { useEffect, useRef, useState } from "react";
import { tone, unlock } from "./audio";
import { record } from "./Tracking";
const data =
  `1|Houseplant|You spent all morning turning toward the sun. It was a lamp.|Someone said “grow up” and you took it literally.|You’ve been in the same pot for six years. Today you discovered the window.
10|Potato|You have eyes everywhere. Still didn’t see the peeler coming.|You aced the couch part of being a couch potato.|You applied for a job at a chip factory. Please withdraw your application.
20|Goldfish|You’ve found a castle! You’ve found a castle! You’ve found a castle!|You’ve been training for a marathon. So far, 18,000 laps and one inch from home.|You learned to play dead. Your owner is heading for the bathroom. Move.
30|Toaster|You have two slots and three slices. This could take a while.|You’re great under pressure. Then you pop up and scare everyone.|Your smoke alarm just gave you a standing ovation.
40|Pigeon|You can find your way home from 500 miles away. You’re still inside the train station.|You walked across eight lanes of traffic. You have wings.|You’ve mastered chess. Knock the pieces over and strut around like you won.
50|Hamster|You ran six miles last night. The view hasn’t changed.|You hid your emergency snacks. Both cheeks are now unavailable for comment.|You got off the wheel to check the map. Bad news.
60|Cat|You solved the puzzle box in seconds. You’re sitting in the packaging.|You taught a human to open doors. Now you’re teaching them to wait.|Your research confirms that gravity still works. We’re out of mugs.
70|Raccoon|You cracked the lock on a $300 trash can for half a taco.|You washed your cotton candy. Take a moment.|You wear a mask and leave ten tiny fingerprints at every crime scene.
80|Sleepwalker|You made breakfast in your sleep. Now find the pan.|You woke up with 8,000 steps. Your fitness app is thrilled. Your feet are muddy.|You finally got to work on time. In pajamas. On Sunday.
90|Intern|You fixed the printer. That’s your career now.|You clicked Reply All to ask what Reply All does.|You took minutes at the meeting. It took hours.
100|Average Joe|You went into the kitchen for a reason. Let us know if it comes back to you.|You found your phone by calling it. From your phone.|You read “push,” pulled twice, then checked if anyone saw.
110|Detective|You tracked the missing cookie to a trail of crumbs. On your shirt.|You solved the locked-room mystery. Now solve how to get out.|You know exactly who stole your lunch. Proving it to the cat is another matter.
120|Chess Master|You’re six moves ahead. Your opponent is playing checkers.|You sacrificed your queen for a brilliant attack. She took the car.|You beat the computer at chess. It beat you at finding the Wi-Fi settings.
130|Inventor|You invented a silent alarm clock. You’re three hours late.|Your solar-powered flashlight works beautifully until sunset.|You built a machine that folds fitted sheets. Name your price.
145|Professor|You wrote a book on memory. You already own three copies.|You explained the universe in 45 minutes. The microphone was off.|You’ve published 86 papers. The printer has published one.
160|Einstein|You proved time is relative. Your boss still calls it late.|You bent space and time to reach the remote. It needs batteries.|You solved the mysteries of the universe. The fitted sheet remains undefeated.`
    .split("\n")
    .map((s) => s.split("|"));
const art = [
  <g key="0">
    <path
      d="M0 5V-17M0 -7Q-29 -2 -29 -25Q-4 -28 0 -7M0 -14Q1 -34 26 -33Q27 -10 0 -14"
      fill="#55deb4"
    />
    <path d="M-22 0H22L17 29H-17Z" fill="#ff855b" />
    <path d="M-25 -5H25V4H-25Z" fill="#fff9de" />
    <g transform="translate(0 10)">
      <circle cx="-10" cy="1" r="1.8" fill="#14172c" />
      <circle cx="10" cy="1" r="1.8" fill="#14172c" />
      <path d="M-4 8Q0 13 4 8" fill="none" />
    </g>
  </g>,
  <g key="1">
    <path
      d="M-22 18Q-36 -2 -10 -23Q14 -39 24 -13Q38 22 9 26Q-11 30 -22 18Z"
      fill="#e7ab60"
    />
    <circle cx="-10" cy="1" r="1.8" fill="#14172c" />
    <circle cx="10" cy="1" r="1.8" fill="#14172c" />
    <path d="M-4 8Q0 13 4 8" fill="none" />
    <path d="M-16 14l3 2M8 -15l4 2M17 11l1 1" fill="none" />
  </g>,
  <g key="2">
    <path
      d="M-14 0L-31 -18V18ZM-17 -3Q4 -42 27 -6Q32 17 10 20Q-11 22 -17 -3Z"
      fill="#ff952b"
    />
    <circle cx="12" cy="-4" r="8" fill="white" />
    <circle cx="14" cy="-4" r="2" fill="#14172c" />
    <path d="M0 3L-6 10M17 11L24 9" fill="none" />
  </g>,
  <g key="3">
    <path d="M-15 -4V-17C-30 -30 30 -30 15 -17V-4Z" fill="#ffd13d" />
    <path
      d="M-25 22V-4Q-25 -10 -19 -10H19Q25 -10 25 -4V22ZM25 0H32V9"
      fill="#92dfff"
    />
    <circle cx="-10" cy="1" r="1.8" fill="#14172c" />
    <circle cx="10" cy="1" r="1.8" fill="#14172c" />
    <path d="M-4 8Q0 13 4 8" fill="none" />
  </g>,
  <g key="4">
    <path
      d="M-28 18L-12 0Q-16 -32 10 -28Q27 -24 20 -4Q32 22 4 24Z"
      fill="#9ba7df"
    />
    <path d="M20 -14L32 -7L20 -5Z" fill="#ffd13d" />
    <circle cx="8" cy="-15" r="3" fill="#14172c" />
    <path d="M-14 1Q3 -7 6 6Q1 19 -16 13Z" fill="#55deb4" />
  </g>,
  <g key="5">
    <circle cx="-18" cy="-16" r="11" fill="#ff829f" />
    <circle cx="18" cy="-16" r="11" fill="#ff829f" />
    <circle cx="0" cy="2" r="25" fill="#f8b776" />
    <circle cx="-9" cy="12" r="9" fill="#fff9de" />
    <circle cx="9" cy="12" r="9" fill="#fff9de" />
    <circle cx="-10" cy="1" r="1.8" fill="#14172c" />
    <circle cx="10" cy="1" r="1.8" fill="#14172c" />
    <path d="M-4 8Q0 13 4 8" fill="none" />
  </g>,
  <g key="6">
    <path
      d="M-24 0L-23 -29L-8 -18H8L23 -29L24 0Q28 23 0 24Q-28 23 -24 0Z"
      fill="#ffb54d"
    />
    <circle cx="-10" cy="1" r="1.8" fill="#14172c" />
    <circle cx="10" cy="1" r="1.8" fill="#14172c" />
    <path d="M-4 8Q0 13 4 8" fill="none" />
    <path d="M-15 6L-32 3M15 6L32 3M-15 12L-30 15M15 12L30 15" fill="none" />
  </g>,
  <g key="7">
    <path
      d="M-26 -24L-7 -16H7L26 -24L24 -10L31 5L0 27L-31 5L-24 -10Z"
      fill="#abb5c7"
    />
    <path d="M-23 -5Q0 -11 23 -5Q20 11 0 6Q-20 11 -23 -5Z" fill="#14172c" />
    <circle cx="-11" cy="0" r="4" fill="white" />
    <circle cx="11" cy="0" r="4" fill="white" />
    <circle cx="0" cy="15" r="3" fill="#14172c" />
  </g>,
  <g key="8">
    <path d="M5 -28Q-8 9 29 8Q13 37 -14 22Q-42 -10 5 -28Z" fill="#ffd13d" />
    <path d="M5 -17H22L6 -3H23" fill="none" />
  </g>,
  <g key="9">
    <path d="M-20 21L-25 -15H20L16 21ZM20 -9Q43 -6 18 10" fill="#fff9de" />
    <circle cx="-10" cy="1" r="1.8" fill="#14172c" />
    <circle cx="10" cy="1" r="1.8" fill="#14172c" />
    <path d="M-4 8Q0 13 4 8" fill="none" />
    <path d="M-10 -21L-13 -29M4 -21L2 -29" fill="none" />
  </g>,
  <g key="10">
    <circle cx="0" cy="0" r="27" fill="#ffd13d" />
    <circle cx="-10" cy="1" r="1.8" fill="#14172c" />
    <circle cx="10" cy="1" r="1.8" fill="#14172c" />
    <path d="M-4 8Q0 13 4 8" fill="none" />
    <path d="M-15 -10h7M9 -11l7 3" fill="none" />
  </g>,
  <g key="11">
    <path d="M4 5L27 27" fill="none" />
    <path d="M10 15L17 8L31 24L24 31Z" fill="#fb885f" />
    <circle cx="-7" cy="-7" r="21" fill="#83deff" />
    <path d="M-19 -9Q-18 -17 -10 -19" fill="none" />
  </g>,
  <g key="12">
    <path
      d="M0 -32V-15M-7 -26H7M-13 12L-23 -10L-12 -17H12L23 -10L13 12ZM-16 12H16L22 25H-22Z"
      fill="#fff9de"
    />
    <path d="M-8 -5H8" fill="none" />
  </g>,
  <g key="13">
    <path
      d="M-10 13C-11 4 -24 3 -22 -12C-18 -38 18 -38 22 -12C24 3 11 4 10 13Z"
      fill="#ffd13d"
    />
    <path d="M-10 13H10V24H-10ZM-6 29H6M0 13V0L-8 -8M0 0L8 -8" fill="#fff9de" />
  </g>,
  <g key="14">
    <path d="M-18 0V15Q0 27 18 15V0M28 -6V18" fill="#7971ef" />
    <path d="M-32 -8L0 -23L32 -8L0 7Z" fill="#938bff" />
    <circle cx="28" cy="19" r="3" fill="#ffd13d" />
  </g>,
  <g key="15">
    <ellipse
      rx="31"
      ry="12"
      transform="rotate(0)"
      fill="none"
      strokeWidth="3"
    />
    <ellipse
      rx="31"
      ry="12"
      transform="rotate(60)"
      fill="none"
      strokeWidth="3"
    />
    <ellipse
      rx="31"
      ry="12"
      transform="rotate(120)"
      fill="none"
      strokeWidth="3"
    />
    <circle cx="0" cy="0" r="5" fill="#ff829f" />
  </g>,
];
const colors = [
  "#76e1c2",
  "#ffe287",
  "#ff9e84",
  "#acafff",
  "#85daff",
  "#ffadce",
  "#ffce68",
  "#91e0e6",
];
export default function IQWheel({ sound }: { sound: boolean }) {
  const dial = useRef<SVGGElement>(null),
    hub = useRef<SVGGElement>(null);
  const raf = useRef(0),
    rotation = useRef(0),
    audio = useRef(sound),
    counts = useRef<number[]>([]);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState([
    "What’s your IQ?",
    "16 possible results. Zero questions.",
  ]);
  useEffect(() => {
    audio.current = sound;
  }, [sound]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        e.code === "Space" &&
        e.target === document.body &&
        !e.altKey &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.shiftKey &&
        !document.querySelector(".shade")?.getClientRects().length
      ) {
        e.preventDefault();
        if (!e.repeat) roll();
      }
    }
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      cancelAnimationFrame(raf.current);
    };
  }, []);
  function roll() {
    if (raf.current) return;
    if (audio.current) unlock();
    setBusy(true);
    setResult(["Counting brain cells…", ""]);
    const i = Math.floor(Math.random() * data.length),
      start = rotation.current,
      end = start + 1800 + ((360 - i * 22.5 - start) % 360);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches,
      begin = performance.now();
    let tick = 0,
      last = -Infinity;
    function frame(t: number) {
      const f = reduced ? 1 : Math.max(0, Math.min(1, (t - begin) / 3900));
      const a = start + (end - start) * (1 - (1 - f) ** 3);
      if (dial.current) dial.current.style.transform = "rotate(" + a + "deg)";
      if (f < 1) {
        const n = Math.round(a / 22.5);
        if (n !== tick && t - last > 42 && audio.current) {
          tone();
          tick = n;
          last = t;
        }
        raf.current = requestAnimationFrame(frame);
        return;
      }
      rotation.current = end % 360;
      const variant = counts.current[i] ?? Math.floor(Math.random() * 3);
      counts.current[i] = (variant + 1) % 3;
      setResult([
        "IQ " + data[i][0] + " · " + data[i][1],
        data[i][variant + 2],
        data[i][0],
      ]);
      raf.current = 0;
      setBusy(false);
      if (audio.current) tone(true);
      if (!reduced)
        hub.current?.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(1.13)" },
            { transform: "scale(1)" },
          ],
          400,
        );
      record("wheel_spin", "iq-wheel");
    }
    raf.current = requestAnimationFrame(frame);
  }
  return (
    <div className="game iqWheel">
      <div className="arrow" aria-hidden="true" />
      <button
        className="viewport"
        style={{ width: "min(100%, max(300px, calc(100cqh - 377px)), 590px)" }}
        aria-label="Spin the IQ wheel"
        onClick={roll}
        disabled={busy}
      >
        <svg viewBox="0 0 800 800" aria-hidden="true">
          <circle
            cx="400"
            cy="400"
            r="395"
            fill="#131427"
            stroke="#fff3c2"
            strokeWidth="7"
          />
          <g ref={dial} style={{ transformOrigin: "400px 400px" }}>
            {data.map(([, name], i) => {
              const flip = i > 4 && i < 12;
              return (
                <g key={name} transform={`rotate(${i * 22.5} 400 400)`}>
                  <path
                    d="M400 400L326.25 29.26A378 378 0 0 1 473.75 29.26Z"
                    stroke="#14172c"
                    strokeWidth="5"
                    fill={colors[i % 8]}
                  />
                  <circle cx="400" cy="14" r="5" fill="#ffd13d" />
                  <g
                    transform={`translate(400 88) rotate(${flip ? 180 : 0})`}
                    stroke="#14172c"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle r="46" fill="#fff9de" />
                    {art[i]}
                  </g>
                  <g
                    fill="#14172c"
                    fontFamily="Arial,sans-serif"
                    fontWeight="900"
                    textAnchor="middle"
                    transform={`translate(400 216) rotate(${flip ? 90 : -90})`}
                  >
                    <text
                      y="10"
                      fontSize="29"
                      textLength={Math.min(142, name.length * 19)}
                      lengthAdjust="spacingAndGlyphs"
                    >
                      {name.toUpperCase()}
                    </text>
                  </g>
                </g>
              );
            })}
          </g>
          <g ref={hub} style={{ transformOrigin: "400px 400px" }}>
            <circle
              cx="400"
              cy="400"
              r="105"
              fill="#101124"
              stroke="#fff4c9"
              strokeWidth="5"
            />
            <g
              visibility={result[2] ? "hidden" : "visible"}
              transform="translate(400 400)"
              stroke="#14172c"
              strokeWidth="6"
              strokeLinecap="round"
            >
              <path
                fill="#ff8eaf"
                stroke="#fff1d2"
                d="M0 -63C-16 -84 -52 -70 -51 -47Q-80 -43 -74 -12Q-96 15 -66 37Q-62 65 -38 59Q-14 80 0 59Q14 80 38 59Q62 65 66 37Q96 15 74 -12Q80 -43 51 -47C52 -70 16 -84 0 -63Z"
              />
              <path
                stroke="#bc3d74"
                fill="none"
                d="M0 -62V-28M-52 -47Q-32 -47 -33 -28M52 -47Q32 -47 33 -28M-15 -51L0 -39M-67 38L-49 32M67 38L49 32"
              />
              <g fill="#fffbed" strokeWidth="8">
                <circle cx="-31" cy="3" r="25" />
                <circle cx="31" cy="3" r="25" />
                <path d="M-6 0H6M56 -5L70 -10M-56 -5L-70 -10" />
              </g>
              <circle cx="-25" cy="1" r="5" />
              <circle cx="37" cy="1" r="5" />
              <path fill="none" d="M-12 37Q0 49 12 37" />
            </g>
            <g
              fill="#ffce13"
              textAnchor="middle"
              fontFamily="Arial,sans-serif"
              fontWeight="900"
              visibility={result[2] ? "visible" : "hidden"}
            >
              <text x="400" y="376" fontSize="35" fill="white">
                IQ
              </text>
              <text x="400" y="452" fontSize="80" id="num">{result[2]}</text>
            </g>
          </g>
        </svg>
      </button>
      <button className="primary" onClick={roll} disabled={busy}>
        {busy ? "SPINNING" : "SPIN"}
      </button>
      <div
        role="status"
        aria-atomic="true"
        style={{ marginTop: 16, maxWidth: 640 }}
      >
        <strong
          style={{
            color: "var(--yellow)",
            textTransform: "uppercase",
            fontSize: "clamp(21px,4vw,28px)",
          }}
        >
          {result[0]}
        </strong>
        <p style={{ fontWeight: 600, fontSize: "clamp(16px,2vw,20px)" }}>
          {result[1]}
        </p>
        <div style={{ color: "var(--muted)", fontSize: 13, marginTop: 10 }}>
          Just for fun • Random scores, not an IQ test.
        </div>
      </div>
    </div>
  );
}
