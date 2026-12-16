import { useEffect, useRef, useState } from "react";
import countries from "../public/countries.json";
import { tone, unlock } from "./audio";
import { record } from "./Tracking";

const count = countries.length;
const wrap = (i: number) => ((i % count) + count) % count;
const colors = ["#174a72", "#0c665f", "#83412e", "#493f86", "#853657"];
// Project only the sectors near the pointer, keeping the arc legible on small screens.
function paint(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement | null,
  position: number,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const scale = Math.min(2, window.devicePixelRatio || 1);
  const w = canvas.width / scale,
    h = canvas.height / scale;
  const radius = Math.max(490, w * 0.82);
  const step = 0.15;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.translate(w / 2, radius + 6);
  for (let i = Math.round(position) - 8; i <= Math.round(position) + 8; i++) {
    const index = wrap(i),
      country = countries[index];
    ctx.save();
    ctx.rotate((i - position) * step);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, -Math.PI / 2 - step / 2, -Math.PI / 2 + step / 2);
    ctx.closePath();
    ctx.fillStyle = colors[index % colors.length];
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#fbd682";
    ctx.stroke();
    ctx.fillStyle = "#ffdb83";
    ctx.fillRect(-2, -radius + 7, 4, 8);
    const fw = Math.floor((radius - 65) * step * 0.84),
      fh = fw * 0.75;
    const fy = -radius + 25;
    if (image?.naturalWidth) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-fw / 2 - 1, fy - 1, fw + 2, fh + 2);
      ctx.drawImage(
        image,
        (index % 15) * 144,
        Math.floor(index / 15) * 108,
        144,
        108,
        -fw / 2,
        fy,
        fw,
        fh,
      );
    } else {
      ctx.fillStyle = "white";
      ctx.font = "bold 20px Arial";
      ctx.textAlign = "center";
      ctx.fillText(country.code, 0, fy + fh * 0.75);
    }
    ctx.translate(0, fy + fh + 14);
    ctx.rotate(Math.PI / 2);
    ctx.fillStyle = "white";
    ctx.font = "bold " + (w < 500 ? 17 : 20) + "px Arial";
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    const length = h - fh - 83;
    const words = country.name.split(" ");
    if (ctx.measureText(country.name).width > length && words.length > 1) {
      let split = 1;
      for (let j = 2; j < words.length; j++)
        if (
          Math.abs(
            words.slice(0, j).join(" ").length - country.name.length / 2,
          ) <
          Math.abs(
            words.slice(0, split).join(" ").length - country.name.length / 2,
          )
        )
          split = j;
      ctx.fillText(words.slice(0, split).join(" "), 0, -10, length);
      ctx.fillText(words.slice(split).join(" "), 0, 10, length);
    } else ctx.fillText(country.name, 0, 0, length);
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, 2 * Math.PI);
  ctx.lineWidth = 8;
  ctx.strokeStyle = "#ffd36c";
  ctx.stroke();
}
export function Country({ sound }: { sound: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null),
    flags = useRef<HTMLImageElement | null>(null);
  const position = useRef(countries.findIndex((c) => c.code === "CZ")),
    frame = useRef(0),
    audible = useRef(sound);
  const [busy, setBusy] = useState(false),
    [result, setResult] = useState<number | null>(null);
  useEffect(() => {
    audible.current = sound;
  }, [sound]);
  useEffect(() => {
    const el = canvas.current!;
    const image = new Image();
    image.onload = () => {
      flags.current = image;
      paint(el, image, position.current);
    };
    image.src = "/country-flags.webp";
    const resize = new ResizeObserver(() => {
      const scale = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.round(el.clientWidth * scale);
      el.height = Math.round(el.clientHeight * scale);
      paint(el, flags.current, position.current);
    });
    resize.observe(el);
    return () => {
      resize.disconnect();
      image.onload = null;
      cancelAnimationFrame(frame.current);
    };
  }, []);
  function spin() {
    if (frame.current) return;
    if (sound) unlock();
    setBusy(true);
    setResult(null);
    const start = position.current,
      target = Math.floor(Math.random() * count);
    const distance = 24 + wrap(start - target - 24);
    const begin = performance.now(),
      reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let last = -Infinity;
    function draw(now: number) {
      const u = reduced ? 1 : Math.min(1, Math.max(0, now - begin) / 3900);
      const next = start - distance * (1 - (1 - u) ** 3);
      if (
        audible.current &&
        u < 1 &&
        Math.round(next) !== Math.round(position.current) &&
        now - last >= 50
      ) {
        tone();
        last = now;
      }
      position.current = u === 1 ? target : next;
      paint(canvas.current!, flags.current, position.current);
      if (u < 1) {
        frame.current = requestAnimationFrame(draw);
        return;
      }
      frame.current = 0;
      setBusy(false);
      setResult(target);
      if (audible.current) tone(true);
      record("wheel_spin", "country-wheel");
    }
    frame.current = requestAnimationFrame(draw);
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        e.code === "Space" &&
        !e.repeat &&
        !e.altKey &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.shiftKey &&
        e.target === document.body &&
        !document.querySelector(".shade")?.getClientRects().length
      ) {
        e.preventDefault();
        spin();
      }
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  });
  return (
    <div className="game atlas">
      <div className="unit">
        <div className="arrow" />
        <button
          className="viewport"
          disabled={busy}
          onClick={spin}
          aria-label="Spin the country wheel"
        >
          <canvas className="disc" ref={canvas} />
        </button>
        <button className="primary" disabled={busy} onClick={spin}>
          {busy ? "SPINNING…" : "SPIN"}
        </button>
      </div>
      <div role="status" className="destination">
        {result === null ? (
          <span>
            {busy ? "Around the world…" : "195 countries · Equal chances"}
          </span>
        ) : (
          <>
            <div
              className="flag"
              style={{
                backgroundPosition:
                  ((result % 15) * 100) / 14 +
                  "% " +
                  (Math.floor(result / 15) * 100) / 12 +
                  "%",
              }}
            />
            <div>
              <strong>{countries[result].name}</strong>
              <div>{countries[result].capital}</div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
