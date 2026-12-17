import { useEffect, useRef } from "react";
import type { Entry } from "./model";

export function Money({ items }: { items: Entry[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current?.getContext("2d");
    if (!g) return;
    const values = items.map((item) => Number(item.label)),
      tau = Math.PI * 2,
      d = tau / values.length;
    g.resetTransform();
    g.clearRect(0, 0, 1600, 1600);
    g.translate(800, 800);
    const gold = g.createLinearGradient(-480, -700, 380, 700);
    ["#ac6716", "#fff9bd", "#d58d22", "#fff297", "#a65a09", "#ffe686"].forEach(
      (v, i) => gold.addColorStop(i / 5, v),
    );
    const disc = (r: number, color: string | CanvasGradient) => {
      g.beginPath();
      g.arc(0, 0, r, 0, tau);
      g.fillStyle = color;
      g.fill();
    };
    disc(787, gold);
    disc(777, "#402005");
    disc(770, gold);
    disc(739, "#552e08");
    disc(732, "#fcdf85");
    g.textAlign = "center";
    g.textBaseline = "middle";
    values.forEach((v, i) => {
      g.save();
      g.rotate((i + 0.5) * d - Math.PI / 2);
      const big = v >= 1e6,
        grad = g.createLinearGradient(0, 0, 730, 0);
      (big
        ? ["#874406", "#ffd65a", "#fff3ae", "#df9724"]
        : i % 2
          ? ["#000e12", "#06282b", "#0a4141", "#021616"]
          : ["#012b1b", "#006b45", "#079762", "#005839"]
      ).forEach((color, j) => grad.addColorStop([0, 0.52, 0.83, 1][j], color));
      g.beginPath();
      g.moveTo(0, 0);
      g.arc(0, 0, 727, -d / 2, d / 2);
      g.closePath();
      g.fillStyle = grad;
      g.fill();
      g.strokeStyle = "#ffe39c";
      g.lineWidth = 3;
      g.stroke();
      g.fillStyle = big ? "#382306" : "#ffedab";
      g.font = "46px Georgia";
      g.fillText(big ? "★" : "✦", 300, 2);
      g.fillStyle = big ? "#251603" : "#fffbe6";
      g.font = "bold 69px Arial";
      g.fillText(
        "$" + (v >= 1e6 ? v / 1e6 + "M" : v >= 1000 ? v / 1000 + "K" : v),
        535,
        4,
        311,
      );
      g.rotate(d / 2);
      g.translate(754, 0);
      disc(11, "#88510a");
      disc(7, "#fff9b0");
      g.restore();
    });
    disc(234, "#001d19");
    disc(223, gold);
    disc(214, "#012922");
    for (let i = 0; i < 48; i++) {
      g.rotate(tau / 48);
      g.beginPath();
      g.ellipse(135, 0, 72, 23, 0, 0, tau);
      g.strokeStyle = "#ffdc78";
      g.lineWidth = 2;
      g.stroke();
    }
    disc(156, "#462400");
    disc(150, gold);
    disc(133, "#a26209");
    disc(127, gold);
    g.font = "bold 215px Georgia";
    g.fillStyle = "#fffbab";
    g.fillText("$", 0, 10);
    g.fillStyle = "#673804";
    g.fillText("$", 0, 4);
  }, [items]);
  return (
    <canvas
      aria-hidden
      ref={ref}
      width={1600}
      height={1600}
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}
