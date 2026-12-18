"use client";
import { useEffect, useRef, useState } from "react";
import { tone, unlock } from "./audio";
import { record } from "./Tracking";
const data =
  `Flight|Your maximum altitude is 12 inches. Stairs are still a problem.|You need a running start. About two miles.|Landing is a separate superpower.
Mind Reading|You can only read cats’ minds. It’s mostly criticism.|You get every thought as a 12-minute voice message.|It only works on people reading out loud.
Super Speed|It only kicks in when you’re heading to work.|Your shoes obey the regular laws of physics.|You finished the marathon. Your shorts are still at the start.
Invisibility|Your clothes stay visible. Plan accordingly.|It only works when nobody’s looking.|You still cast a shadow. It waves at people.
Time Travel|You can go anywhere in time as long as it’s last Tuesday.|You can revisit every argument. You still lose.|You went back to stop yourself buying a time machine. Now you have two.
Super Strength|It only works on pickle jars.|You can lift a truck. Good luck putting it down gently.|You’ve broken six phones trying to swipe right.
Teleportation|You always arrive in the nearest bathroom. Occupied or not.|Your luggage goes to Denver.|You can teleport anywhere you’ve been banned from.
Laser Eyes|They turn on when you sneeze. Spring is going to be rough.|You can toast bread just by looking at it. That's the highest setting.|Blink twice to print a receipt on the nearest wall.
Water Breathing|You can breathe underwater. You still can’t swim.|You need to come up for water every ten minutes on land.|It only works in sparkling water.
Magnetism|You attract shopping carts. Even the ones with a bad wheel.|Your keys finally found you. At 90 miles an hour.|You can repel any metal except the spoon stuck to your forehead.
Shapeshifting|You can turn into anyone. They get a notification.|Every disguise comes with your original haircut.|You can become any animal that fits in a toaster.
Healing|You can heal any injury with a kiss. You’ve been hired by a rugby team.|You heal instantly. Your tattoos do too.|You can cure a cold by giving it to yourself.
X-Ray Vision|You can see through walls. Doors still need opening.|It only works on wrapped birthday presents.|You see everyone’s skeleton. Turns out you’re terrible with faces.
Ice Powers|You can freeze anything except your gym membership.|You leave a trail of ice. So far you’ve caught yourself three times.|You can make it snow indoors. Your landlord would like a word.
Cloning|Every copy thinks it’s your turn to do the dishes.|Your clones share your bank account. One just bought a boat.|You made a clone to go to work. It made another clone.
Super Hearing|You can hear a chip bag open three towns away.|You hear what people say about you. So does your mom.|You can hear the ocean in any shell. Including pasta.
Fire Powers|The flames are real. So are the sprinklers.|You need to rub your hands together for 45 minutes.|Every time you light a fire, someone sings Happy Birthday.
Future Sight|You can predict the next sneeze with terrifying accuracy.|You see five seconds ahead. The visions last six seconds.|You know tomorrow’s lottery numbers. In alphabetical order, spelled out in a language you don’t speak.
Telekinesis|You can move objects with your mind. They move one inch to the left.|You can summon the remote. It brings the couch.|It only works on things you can already reach.
Immortality|You’re going to be paying for that lifetime subscription forever.|You live forever. Your knees retired at 35.|You have all eternity to think of a comeback. Still nothing?
Animal Talk|You can talk to animals. The pigeons want a lawyer.|Dogs can finally tell you who’s a good boy. It’s the mailman.|The spiders have names now. You can’t just vacuum up Steve.
Shrinking|You can shrink to the size of an ant. Your voice stays at full volume.|Getting big again requires reaching the top shelf.|Your cat has been waiting for this day.
Force Field|Nothing gets through. Including Wi-Fi.|It activates the instant after impact.|It’s perfectly safe inside. Unfortunately, you’re outside.
Weather Control|You can make it rain by washing your car.|You control the weather on a small island you’ve never heard of.|You can summon a thunderstorm. It follows you home.`
    .split("\n")
    .map((s) => s.split("|"));
const icons = [
  "M-4 17L-21 -13L-5 -7L0 1L5 -7L21 -13L4 17ZM-15 -4L-6 0M15 -4L6 0",
  "M0 17V-16Q-11 -22 -12 -10Q-23 -7 -16 3Q-21 14 0 17Q21 14 16 3Q23 -7 12 -10Q11 -22 0 -16M-12 -10L-7 -5M12 -10L7 -5M-16 3L-9 5M16 3L9 5",
  "M-18 -14H2L17 0L2 14H-18L-4 0ZM-20 0H-14",
  "M-19 -15L19 15M-16 -5L-21 0Q-10 15 4 11M-4 -11Q10 -15 21 0L16 5",
  "M-14 -18H14M-14 18H14M-11 -18Q-12 -6 0 0Q12 6 11 18H-11Q-12 6 0 0Q12 -6 11 -18Z",
  "M-13 16L-19 -8L-11 -10V-15H-3V-18H5V-15H13V-6L18 -5L12 16ZM-11 -10V-3M-3 -15V-5M5 -15V-6M13 -6L1 -3L0 3L6 6",
  "M0 -18A12 18 0 1 0 1 -18ZM-5 0H20L14 -6M20 0L14 6",
  "M-20 0Q0 -24 20 0Q0 24 -20 0ZM0 -5A5 5 0 1 0 1 -5ZM0 0L19 16",
  "M0 -19Q-28 15 0 18Q28 15 0 -19ZM-7 5L-4 9",
  "M-16 -16V3A16 16 0 0 0 16 3V-16H6V3A6 6 0 0 1 -6 3V-16ZM-16 -6H-6M6 -6H16",
  "M-18 -8H16L8 -16M16 -8L8 0M18 8H-16L-8 0M-16 8L-8 16",
  "M-6 -17H6V-6H17V6H6V17H-6V6H-17V-6H-6Z",
  "M-12 -6L6 12Q7 22 14 16Q22 14 16 7L-5 -12Q-7 -22 -14 -16Q-22 -14 -12 -6Z",
  "M0 -19V19M-17 -10L17 10M17 -10L-17 10M-6 -14L0 -9L6 -14M-6 14L0 9L6 14",
  "M-17 7V-17H7V-7M-7 -7H17V17H-7ZM-17 7H-7",
  "M-14 -4C-15 -25 17 -24 11 -5Q4 2 3 12Q-4 24 -11 11M-6 -5Q-4 -16 4 -8L-4 3",
  "M0 18Q-24 13 -12 -10L-6 -2L0 -20Q27 10 0 18ZM0 16L-4 10L0 3L5 11Z",
  "M0 -18A15 15 0 1 0 1 -18ZM-13 17H13M0 -11V5M-7 -3H7",
  "M0 -18L14 -9L0 0L-14 -9ZM-14 -9V6L0 15L14 6V-9M0 0V15",
  "M0 0C-25 -37 -25 37 0 0C25 -37 25 37 0 0Z",
  "M-12 14Q0 -11 12 14Q10 19 0 16Q-10 19 -12 14ZM-17 -4V0M-6 -13V-8M6 -13V-8M17 -4V0",
  "M-17 -17L-5 -5H-15M-5 -5V-15M17 17L5 5H15M5 5V15M-16 16L-6 6M16 -16L6 -6",
  "M0 -18L16 -12Q18 7 0 19Q-18 7 -16 -12ZM0 -11V11",
  "M-12 6Q-25 0 -14 -8Q-4 -25 8 -11Q25 -10 17 6H-12M-7 12L-9 17M4 12L2 17",
];
const polar = (r: number, a: number) =>
  [400 + r * Math.cos(a), 400 + r * Math.sin(a)].join(",");
const burst =
  "M" +
  Array.from({ length: 28 }, (_, i) =>
    polar(i % 2 ? 54 : 100, (i * Math.PI) / 14),
  ).join("L") +
  "Z";
export default function Superpower({ sound }: { sound: boolean }) {
  const dial = useRef<SVGGElement>(null),
    hub = useRef<SVGGElement>(null);
  const raf = useRef(0),
    rotation = useRef(0),
    audio = useRef(sound),
    counts = useRef<number[]>([]);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState([
    "24 superpowers",
    "Every power comes with a catch.",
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
    setResult(["Choosing your power…", ""]);
    const i = Math.floor(Math.random() * data.length),
      start = rotation.current,
      end = start + 1800 + ((360 - i * 15 - start) % 360);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches,
      begin = performance.now();
    let tick = 0,
      last = -Infinity;
    function frame(t: number) {
      const f = reduced ? 1 : Math.max(0, Math.min(1, (t - begin) / 3900));
      const a = start + (end - start) * (1 - (1 - f) ** 3);
      if (dial.current) dial.current.style.transform = "rotate(" + a + "deg)";
      if (f < 1) {
        const n = Math.round(a / 15);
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
      setResult([data[i][0], data[i][variant + 1]]);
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
      record("wheel_spin", "superpower-wheel");
    }
    raf.current = requestAnimationFrame(frame);
  }
  return (
    <div className="game superpower">
      <div className="arrow" aria-hidden="true" />
      <button
        className="viewport"
        style={{ width: "min(100%, max(300px, calc(100cqh - 352px)), 590px)" }}
        aria-label="Spin the superpower wheel"
        onClick={roll}
        disabled={busy}
      >
        <svg viewBox="0 0 800 800" aria-hidden="true">
          <defs>
            <pattern
              id="powerDots"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(30)"
            >
              <circle cx="5" cy="5" r="2.4" fill="#121328" />
            </pattern>
          </defs>
          <circle
            cx="400"
            cy="400"
            r="395"
            fill="#131427"
            stroke="#fff3c2"
            strokeWidth="7"
          />
          <g ref={dial} style={{ transformOrigin: "400px 400px" }}>
            {data.map(([name], i) => {
              const [bg, ink] = [
                  ["#ffce17", "#101328"],
                  ["#ed334d", "white"],
                  ["#53e1ff", "#101328"],
                  ["#5837b6", "white"],
                ][i % 4],
                flip = i > 6 && i < 18;
              const wedge = "M400 400L350.92 27.22A376 376 0 0 1 449.08 27.22Z";
              return (
                <g key={name} transform={`rotate(${i * 15} 400 400)`}>
                  <path d={wedge} fill={bg} stroke="#0c1022" strokeWidth="5" />
                  <path d={wedge} fill="url(#powerDots)" opacity=".14" />
                  <circle cx="400" cy="14" r="5" fill="#ffda40" />
                  <circle
                    cx="400"
                    cy="73"
                    r="32"
                    fill="#fff9df"
                    stroke="#101327"
                    strokeWidth="5"
                  />
                  <path
                    transform="translate(400 73) scale(1.09)"
                    d={icons[i]}
                    stroke="#101327"
                    strokeWidth="4.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <text
                    transform={`translate(400 197) rotate(${flip ? 90 : -90})`}
                    textAnchor="middle"
                    y="9"
                    fill={ink}
                    fontFamily="Arial,sans-serif"
                    fontWeight="900"
                    fontSize="27"
                    textLength={Math.min(158, name.length * 17)}
                    lengthAdjust="spacingAndGlyphs"
                  >
                    {name.toUpperCase()}
                  </text>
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
            <path d={burst} fill="#ff434e" stroke="#09091c" strokeWidth="6" />
            <path
              d="M413 319L346 414H389L370 483L458 382H414L447 319Z"
              fill="#ffda16"
              stroke="#101124"
              strokeWidth="9"
              strokeLinejoin="round"
            />
            <path d="M414 327L362 405H374L426 327Z" fill="#fff9ce" />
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
      </div>
    </div>
  );
}
