import { useEffect, useRef, useState } from "react";
import { Disc } from "./Disc";
import { entries, landing, underPointer, type Entry } from "./model";
import { magicChime, tone, unlock } from "./audio";
import { record } from "./Tracking";

const second = entries(["4", "1", "5", "3", "6", "2"]);
export function Spinner({
  kind,
  items,
  sound,
  remove,
  reset,
  onBusy,
}: {
  kind: string;
  items: Entry[];
  sound: boolean;
  remove?: (index: number) => void;
  reset?: () => void;
  onBusy?: (busy: boolean) => void;
}) {
  const dice = kind === "dice-roller",
    roulette = kind === "roulette-wheel",
    magic = kind === "magic-8-ball";
  const groups = dice ? [items, second] : [items];
  const [busy, setBusy] = useState([false, false]);
  const [result, setResult] = useState<number | null>(null);
  const [allow, setAllow] = useState(false);
  const discs = useRef<(HTMLDivElement | null)[]>([]);
  const frames = useRef([0, 0]),
    angles = useRef(groups.map((g) => 360 - 180 / g.length));
  useEffect(() => {
    angles.current = [360 - 180 / items.length, 330];
  }, [items]);
  const audible = useRef(sound);
  const silenceChime = useRef<(() => void) | undefined>(undefined);
  useEffect(() => {
    audible.current = sound;
    return () => {
      silenceChime.current?.();
      silenceChime.current = undefined;
    };
  }, [sound]);
  useEffect(() => {
    const ids = frames.current;
    return () => ids.forEach(cancelAnimationFrame);
  }, []);
  function spin(i: number) {
    if (frames.current[i]) return;
    silenceChime.current?.();
    if (sound) unlock();
    const count = groups[i].length,
      start = angles.current[i];
    const end = landing(start, count, Math.floor(Math.random() * count));
    const duration = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : kind === "money-wheel" ? 5050 : roulette || magic || kind === "food-wheel"
        ? 4000
        : 3000;
    setBusy((prev) => prev.map((state, j) => i === j || state));
    onBusy?.(true);
    setResult(null);
    const begin = performance.now();
    let lastTick = -Infinity;
    function draw(now: number) {
      const progress = duration
        ? Math.max(0, Math.min(1, (now - begin) / duration))
        : 1;
      const angle = end - (end - start) * (1 - progress) ** 3;
      const sector = (a: number) => Math.floor((a * count) / 360);
      const disc = discs.current[i];
      if (disc) {
        disc.style.transform = "rotate(" + angle + "deg)";
        if (kind === "yes-no-wheel")
          disc.style.setProperty(
            "--counter-turn",
            360 - 180 / count - angle + "deg",
          );
      }
      if (
        audible.current &&
        progress < 1 &&
        sector(angle) !== sector(angles.current[i]) &&
        now - lastTick >= 42
      ) {
        tone();
        lastTick = now;
      }
      angles.current[i] = angle;
      if (progress < 1) {
        frames.current[i] = requestAnimationFrame(draw);
        return;
      }
      frames.current[i] = 0;
      angles.current[i] = end % 360;
      setBusy((prev) => prev.map((state, j) => i !== j && state));
      if (!dice) setResult(underPointer(end, count));
      if (!frames.current.some(Boolean)) {
        onBusy?.(false);
        if (audible.current) {
          if (magic) silenceChime.current = magicChime();
          else tone(true);
        }
      }
      record("wheel_spin", kind);
    }
    frames.current[i] = requestAnimationFrame(draw);
  }
  function all() {
    if (!busy.some(Boolean)) {
      spin(0);
      if (dice) spin(1);
    }
  }
  useEffect(() => {
    function handle(e: KeyboardEvent) {
      if (
        e.code !== "Space" ||
        document.querySelector(".shade")?.getClientRects().length ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.defaultPrevented ||
        !(e.target instanceof HTMLElement) ||
        e.target.closest(
          "button,a,summary,input,textarea,select,[contenteditable]",
        )
      )
        return;
      e.preventDefault();
      if (!e.repeat) all();
    }
    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  });
  const numbered = kind === "custom-wheel" && items.length > 24;
  const dense =
    kind === "custom-wheel" &&
    (items.length > 15 || items.some((e) => e.label.length > 20));
  return (
    <div className="game">
      {kind === "money-wheel" && <small>Just for fun • USD • No real money or prizes</small>}
      <div className={dice ? "twins" : "single"}>
        {groups.map((group, i) => {
          const action = dice ? "ROLL DIE " + (i + 1) : "SPIN";
          return (
            <div key={i} className="unit">
              <div className="arrow" aria-hidden="true" />
              <button
                type="button"
                className={
                  "viewport " +
                  (roulette
                    ? "arc"
                    : numbered
                      ? "dense numbered"
                      : dense
                        ? "dense"
                        : "")
                }
                disabled={busy[i]}
                aria-label={"Tap to " + action.toLowerCase()}
                onClick={() => spin(i)}
              >
                <div
                  className="disc"
                  style={{
                    ...(numbered && {
                      width: `max(135%, 760px, ${items.length * 12}px)`,
                    }),
                    transform: "rotate(" + (360 - 180 / group.length) + "deg)",
                  }}
                  ref={(el) => {
                    discs.current[i] = el;
                  }}
                >
                  <Disc kind={kind} items={group} />
                </div>
                {magic && <span className="eight">8</span>}
              </button>
              <button
                className="primary"
                disabled={busy[i]}
                onClick={() => spin(i)}
              >
                {busy[i] ? "SPINNING…" : action}
              </button>
            </div>
          );
        })}
      </div>
      {dice && (
        <button
          className="secondary"
          disabled={busy.some(Boolean)}
          onClick={all}
        >
          ROLL BOTH
        </button>
      )}
      {remove && (
        <div className="actions">
          <label>
            <input
              type="checkbox"
              checked={allow}
              onChange={(e) => setAllow(e.target.checked)}
            />{" "}
            Allow removal
          </label>
          {allow && result !== null && items.length > 2 && (
            <button
              className="secondary"
              onClick={() => {
                remove(result);
                setResult(null);
              }}
            >
              REMOVE
            </button>
          )}
          {reset && (
            <button
              className="secondary"
              disabled={busy[0]}
              onClick={() => {
                reset();
                setResult(null);
              }}
            >
              RESET
            </button>
          )}
        </div>
      )}
    </div>
  );
}
