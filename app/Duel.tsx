import { useEffect, useRef, useState } from "react";
import { landing, underPointer } from "./model";
import { tone, unlock } from "./audio";
import { record } from "./Tracking";

const hands = [
  "M-21 34V25Q-34 16 -34 4V-12Q-34 -21 -24 -20Q-21 -31 -10 -26Q-1 -35 8 -27Q20 -30 22 -21Q32 -22 32 -12V7Q32 17 20 25V34Z M-21 -20V-6 M-7 -26V-8 M8 -26V-8 M21 -21V-7 M-32 1Q-29 -6 -21 -6H4Q10 5 -6 8L-11 9Q-3 10 -2 19",
  "M-19 35V26L-38 0Q-39 -10 -30 -6L-19 5V-26Q-13 -36 -7 -26V-5V-35Q-1 -44 5 -35V-5V-30Q11 -39 17 -30V-3V-19Q23 -27 29 -19V8Q29 19 18 26V35Z M-18 6Q-5 5 -4 17",
  "M-17 35V26Q-31 16 -30 0Q-30 -9 -19 -7L-29 -31Q-30 -41 -19 -38L-2 -9L10 -37Q19 -44 22 -33L14 -7Q22 -11 24 -3Q34 -4 32 7Q31 20 19 26V35Z M-20 -7L1 -3Q7 6 -6 9L-13 9 M14 -7L9 5Q8 14 18 12L24 -3 M-9 10Q-3 13 -4 20",
];
function Hand({ index }: { index: number }) {
  return (
    <path
      fill="#fff3cd"
      stroke="#151724"
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
      d={hands[index]}
    />
  );
}
function Face({ moves }: { moves: string[] }) {
  return (
    <svg viewBox="-200 -200 400 400" aria-hidden="true">
      <circle r="198" fill="#101929" stroke="#ffce13" strokeWidth="4" />
      {moves.map((m, i) => (
        <g key={m} transform={`rotate(${i * 120 + 60})`}>
          <path
            d="M0 0L-162.81 -94A188 188 0 0 1 162.81 -94Z"
            fill={["#d74851", "#2477c8", "#0c946f"][i]}
            stroke="#121828"
            strokeWidth="4"
          />
          <g transform="translate(0 -127) scale(1.16)">
            <Hand index={i} />
          </g>
          <text
            y="-55"
            textAnchor="middle"
            fill="white"
            fontWeight="900"
            fontSize="22"
          >
            {m.toUpperCase()}
          </text>
        </g>
      ))}
      <circle r="32" fill="#101929" stroke="#ffce13" strokeWidth="4" />
      <circle r="19" fill="none" stroke="#ffce13" strokeWidth="3" />
      {[0, 45, 90, 135].map((a) => (
        <path
          key={a}
          transform={`rotate(${a})`}
          d="M0 -19V19"
          stroke="#ffce13"
          strokeWidth="3"
        />
      ))}
    </svg>
  );
}
export function Duel({ sound, moves }: { sound: boolean; moves: string[] }) {
  const [score, setScore] = useState([0, 0]),
    [busy, setBusy] = useState(false),
    [status, setStatus] = useState("Pick a move or spin both");
  const frame = useRef(0),
    angles = useRef([300, 180]),
    discs = useRef<(HTMLDivElement | null)[]>([]),
    audio = useRef(sound);
  const done = score.includes(3);
  useEffect(() => {
    audio.current = sound;
  }, [sound]);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  function reset() {
    setScore([0, 0]);
    setStatus("Pick a move or spin both");
  }
  function play(choice?: number) {
    if (frame.current || done) return;
    const start = angles.current;
    const end = start.map((a, i) =>
      landing(
        a,
        3,
        i === 0 && choice !== undefined
          ? choice
          : Math.floor(Math.random() * 3),
      ),
    );
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const begin = performance.now();
    if (sound) unlock();
    setBusy(true);
    setStatus("Spinning…");
    let last = underPointer(start[0], 3);
    function animate(time: number) {
      const elapsed = Math.max(0, time - begin);
      end.forEach((angle, i) => {
        const u = reduced ? 1 : Math.min(1, elapsed / (i ? 2100 : 1850));
        const a = angle - (angle - start[i]) * (1 - u) ** 3;
        const el = discs.current[i];
        if (el) el.style.transform = `rotate(${a}deg)`;
        if (!i) {
          const k = underPointer(a, 3);
          if (k !== last && audio.current && !reduced) tone();
          last = k;
        }
      });
      if (!reduced && elapsed < 2100) {
        frame.current = requestAnimationFrame(animate);
        return;
      }
      angles.current = end;
      frame.current = 0;
      const [a, b] = end.map((x) => underPointer(x, 3));
      const winner = a === b ? -1 : (a + 2) % 3 === b ? 0 : 1;
      const next = score.map((n, i) => n + Number(i === winner));
      setScore(next);
      setBusy(false);
      setStatus(
        winner === -1
          ? "Tie · Spin again"
          : next.includes(3)
            ? winner === 0
              ? "You win the match!"
              : "CPU wins the match!"
            : winner === 0
              ? "You win this round!"
              : "CPU wins this round!",
      );
      if (audio.current) tone(true);
      record("wheel_spin", "rock-paper-scissors");
    }
    frame.current = requestAnimationFrame(animate);
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.code === "Space" && !e.repeat && e.target === document.body) {
        e.preventDefault();
        if (!done) play();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  return (
    <div className="game duel">
      <small>FIRST TO 3</small>
      <div className="twins">
        {["YOU", "CPU"].map((name, i) => (
          <div key={name} className="unit">
            <strong>
              {name} <b>{score[i]}</b>
            </strong>
            <div className="arrow" />
            <button
              className="viewport"
              disabled={busy || done}
              aria-label={name + " wheel – spin both"}
              onClick={() => play()}
            >
              <div
                className="disc"
                ref={(e) => {
                  discs.current[i] = e;
                }}
                style={{ transform: `rotate(${i ? 180 : 300}deg)` }}
              >
                <Face moves={moves} />
              </div>
            </button>
          </div>
        ))}
      </div>
      <div role="status">{status}</div>
      <div className="gestures">
        {moves.map((m, i) => (
          <button key={m} disabled={busy || done} onClick={() => play(i)}>
            <svg viewBox="-44 -44 88 88" aria-hidden="true">
              <Hand index={i} />
            </svg>
            {m}
          </button>
        ))}
      </div>
      <button
        className="primary"
        disabled={busy}
        onClick={() => (done ? reset() : play())}
      >
        {done ? "PLAY AGAIN" : "SPIN BOTH"}
      </button>
      {!done && (
        <button className="restart" disabled={busy} onClick={reset}>
          Reset score
        </button>
      )}
    </div>
  );
}
