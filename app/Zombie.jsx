"use client";
import { useEffect, useRef } from "react";
import { record } from "./Tracking";
import "./zombie.css";

const data = [
  [
    "1 DAY",
    "You went back for your phone charger.",
    "You made it home. Your roommate beat you there by a bite.",
    "You slept through the evacuation. Best sleep in years.",
  ],
  [
    "10 YEARS",
    "You survived the zombies. The mosquitoes got you.",
    "You invented a cure. The cap was childproof.",
    "You built a zombie-proof city. Then came the tourists.",
  ],
  [
    "5 SEC",
    "You tried to pet one.",
    "You held the door open. Old habits die hard.",
    "You yelled “Bite me!” Excellent customer service.",
  ],
  [
    "2 WEEKS",
    "Your hiding spot was perfect. Then your alarm went off.",
    "You forgot to cancel your weekly drum lesson.",
    "Your smartwatch congratulated you on staying quiet.",
  ],
  [
    "6 HRS",
    "You picked a glass door for your barricade.",
    "You took the stairs. They took the elevator.",
    "You found a safe room. So did everyone else.",
  ],
  [
    "50 YEARS",
    "You outlived most of the zombies.",
    "You died peacefully in bed. Then you got back up.",
    "Your grandkids finally believed your zombie stories.",
  ],
  [
    "1 MIN",
    "You forgot how doors work.",
    "You read the terms and conditions before escaping.",
    "You pulled. The door said PUSH.",
  ],
  [
    "3 MONTHS",
    "You taught one to fetch. It brought friends.",
    "Your parrot learned to yell “Fresh meat!”",
    "You trained a guard dog. They threw a tennis ball.",
  ],
  [
    "3 DAYS",
    "You trusted someone who said “It’s just a scratch.”",
    "You followed the evacuation signs back to work.",
    "You left a five-star review with your exact location.",
  ],
  [
    "1 YEAR",
    "You became a survival expert. Almost.",
    "You lit a flare to celebrate the anniversary.",
    "Your bunker had a one-year warranty. To the minute.",
  ],
  [
    "30 SEC",
    "You waited for the walk signal.",
    "You paused to tie your shoes. You were wearing Crocs.",
    "You tried to skip the intro. This was the game.",
  ],
  [
    "2 YEARS",
    "You ran a marathon. They ran a marathon plus one yard.",
    "You dug an escape tunnel straight into a cemetery.",
    "You finally got a date. They wanted you for dinner.",
  ],
  [
    "FOREVER",
    "Plot twist. You're the zombie.",
    "You haven't aged a day since the bite.",
    "Good news, you're immortal. Bad news, you crave brains.",
  ],
  [
    "10 MIN",
    "You thought it was a Halloween party.",
    "You joined the zombie walk. There was no parade.",
    "You stopped to explain why zombies can't run. They can.",
  ],
  [
    "5 YEARS",
    "You started a podcast. They followed your voice.",
    "You wrote a bestseller. The book signing got crowded.",
    "You won five years of hide-and-seek. Then you sneezed.",
  ],
  [
    "12 HRS",
    "You opened the door for a pizza you never ordered.",
    "You ordered a ride. The driver had one star and no pulse.",
    "You made it to the roof. The ladder was still down.",
  ],
  [
    "1 WEEK",
    "Turns out zombies can swim.",
    "You built a raft. They walked along the bottom.",
    "You ran out of coffee and decided to risk it.",
  ],
  [
    "3 SEC",
    "You were patient zero.",
    "The tutorial asked you to look behind you.",
    "You spawned in the wrong team’s lunchbox.",
  ],
  [
    "25 YEARS",
    "You retired. Your replacement left the gate open.",
    "Your fortress became a museum. Free entry on Sundays.",
    "You took one last victory lap. On a mobility scooter.",
  ],
  [
    "1 HR",
    "You stopped for a selfie.",
    "You went live. Briefly.",
    "You tried to outrun them in flip-flops.",
  ],
  [
    "6 MONTHS",
    "Your survival guide was written by ChatGPT.",
    "You bought a survival kit. Batteries sold separately.",
    "You planted a garden. The scarecrow changed positions.",
  ],
  [
    "2 DAYS",
    "Your dog barked. You barked back.",
    "You hid in a library. Someone had to say “Shhh!”",
    "You found the perfect disguise. Then you hiccupped.",
  ],
  [
    "3 HRS",
    "You hid in the freezer. It locks from the outside.",
    "You hid in a photo booth. The flash gave you away.",
    "You crawled into a vent. So did the guy from accounting.",
  ],
  [
    "1 MONTH",
    "You finally found a car. You also found the horn.",
    "You got the truck running. It was an ice cream truck.",
    "You found a helicopter. Your pilot had only played the game.",
  ],
];
function mount(root) {
  let raf,
    timer,
    disposed = false;
  const $ = (id) => root.querySelector("#" + id),
    face = $("face"),
    tau = Math.PI * 2,
    N = data.length,
    d = tau / N;
  function rng(seed) {
    return () =>
      (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  }
  function scenery() {
    const c = $("sky"),
      g = c.getContext("2d"),
      r = rng(43),
      W = (c.width = c.clientWidth),
      H = (c.height = c.clientHeight);
    let bg = g.createRadialGradient(
      W / 2,
      H * 0.58,
      0,
      W / 2,
      H * 0.54,
      Math.max(H * 0.65, W * 0.68),
    );
    ["#749340", "#334926", "#111d15", "#060908", "#030604"].forEach((v, i) =>
      bg.addColorStop(i / 4, v),
    );
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);
    for (let layer = 0; layer < 3; layer++) {
      g.fillStyle = ["#121e17aa", "#0a120eef", "#040806"][layer];
      let y = H * (0.59 + layer * 0.13);
      for (let x = -10; x < W;) {
        let w = 18 + r() * 66,
          h = r() * H * 0.19;
        g.fillRect(x, y - h, w, H);
        g.fillRect(x + 5, y - h - 8, w * 0.42, 9);
        if (r() < 0.4) g.fillRect(x + 8, y - h - 47, 1, 50);
        x += w + 2;
      }
    }
    for (let i = 0; i < 75; i++) {
      let x = r() * W,
        y = H * (0.87 + r() * 0.15),
        s = H * (0.0007 + r() * 0.0015);
      g.save();
      g.translate(x, y);
      g.scale(s, s);
      g.rotate(r() * 0.6 - 0.3);
      g.fillStyle = "#020504";
      g.beginPath();
      g.ellipse(0, -39, 12, 16, 0, 0, tau);
      g.fill();
      g.fillRect(-6, -32, 12, 16);
      g.beginPath();
      g.ellipse(0, 12, 26, 37, 0, 0, tau);
      g.fill();
      g.restore();
    }
    const hand = new Path2D(
      "M-28 160L-15 33L-35 4L-44 -31L-56 -48L-72 -51L-69 -59L-50 -58L-34 -43L-24 -23L-26 -80L-18 -106L-11 -105L-14 -78L-10 -38L-3 -93L8 -118L18 -122L20 -116L9 -90L5 -38L19 -78L34 -99L46 -100L47 -94L30 -74L20 -26L45 -61L59 -66L62 -60L49 -48L32 -12L22 19L13 32L40 160Z",
    );
    for (let [x, y, a, s] of [
      [0.09, 0.86, -0.27, 1],
      [0.22, 0.93, 0.3, 0.8],
      [0.9, 0.8, 0.42, 1.3],
      [0.78, 1, -0.38, 1],
    ]) {
      g.save();
      g.translate(W * x, H * y);
      g.rotate(a);
      g.scale((s * H) / 920, (s * H) / 920);
      g.fillStyle = "#010302";
      g.fill(hand);
      g.restore();
    }
    for (let i = 0; i < (W * H) / 40; i++) {
      g.fillStyle = r() < 0.99 ? "#0002" : "#ccff6655";
      g.fillRect(r() * W, r() * H, 1.3, 1.3);
    }
  }
  const observer = new ResizeObserver(scenery);
  observer.observe(root.parentElement);
  function render() {
    let g = face.getContext("2d"),
      r = rng(56);
    g.setTransform(1, 0, 0, 1, 800, 800);
    function disc(radius, color) {
      g.beginPath();
      g.arc(0, 0, radius, 0, tau);
      g.fillStyle = color;
      g.fill();
    }
    let metal = g.createLinearGradient(-640, -720, 580, 740);
    [
      "#3b221a",
      "#c58047",
      "#513624",
      "#dfbc82",
      "#382115",
      "#905229",
      "#251913",
    ].forEach((v, i) => metal.addColorStop(i / 6, v));
    disc(790, metal);
    disc(777, "#191b13");
    disc(766, metal);
    disc(721, "#050b06");
    disc(711, "#aff946");
    for (let i = 0; i < 18000; i++) {
      let a = r() * tau,
        l = 718 + 71 * r();
      g.fillStyle = r() < 0.6 ? "#541e0c77" : "#ffb86355";
      g.fillRect(l * Math.cos(a), l * Math.sin(a), r() * 6, r() * 7);
    }
    data.forEach(([label], i) => {
      g.save();
      g.rotate(i * d - Math.PI / 2);
      let grad = g.createLinearGradient(235, 0, 710, 0);
      let special = label === "FOREVER";
      (special
        ? ["#598814", "#caff32", "#8ed128"]
        : i % 2
          ? ["#071009", "#18261c", "#050e09"]
          : ["#162c16", "#375f23", "#132f14"]
      ).forEach((col, j) => grad.addColorStop(j / 2, col));
      g.beginPath();
      g.moveTo(0, 0);
      g.arc(0, 0, 706, -d / 2, d / 2);
      g.closePath();
      g.fillStyle = grad;
      g.fill();
      g.strokeStyle = "#768552";
      g.lineWidth = 3;
      g.stroke();
      g.fillStyle = special ? "#112006" : i % 2 ? "#c3ff71" : "#f6ffdc";
      g.font = "62px Outbreak,Arial";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(label, 494, 0, 340);
      g.fillRect(675, -11, 10, 22);
      g.rotate(d / 2);
      g.translate(743, 0);
      disc(19, "#2b1c0d");
      disc(14, "#b39969");
      disc(11, "#64503a");
      g.fillStyle = "#18140e";
      g.fillRect(-10, -2, 20, 5);
      g.restore();
    });
    for (let i = 0; i < 12500; i++) {
      let a = r() * tau,
        l = 260 + 444 * r();
      g.fillStyle = r() < 0.9 ? "#02070044" : "#e6ffa433";
      g.fillRect(l * Math.cos(a), l * Math.sin(a), r() * 5, r() * 4);
    }
    disc(277, "#0a0b09");
    disc(266, metal);
    disc(244, "#12180c");
    for (let i = 0; i < 40; i++) {
      g.rotate(tau / 40);
      g.fillStyle = "#c2df49";
      g.beginPath();
      g.moveTo(214, -13);
      g.lineTo(237, -2);
      g.lineTo(237, 15);
      g.lineTo(214, 4);
      g.fill();
    }
    disc(211, "#11190f");
    disc(201, "#668b30");
    disc(197, "#091208");
    g.save();
    g.shadowColor = "#9dff00";
    g.shadowBlur = 23;
    g.strokeStyle = "#a5ef32";
    g.lineWidth = 21;
    g.beginPath();
    g.arc(0, 0, 91, 0, tau);
    g.stroke();
    g.restore();
    for (let j = 0; j < 3; j++) {
      g.rotate(tau / 3);
      g.fillStyle = "#c1ff36";
      g.beginPath();
      g.arc(0, -85, 79, 0, tau);
      g.arc(0, -122, 58, 0, tau, true);
      g.fill("evenodd");
      g.fillStyle = "#091208";
      g.fillRect(-5, -180, 10, 30);
    }
    disc(24, "#091208");
    for (let i = 0; i < 3; i++) {
      g.rotate(tau / 3);
      g.fillStyle = "#091208";
      g.fillRect(-6, -75, 12, 75);
    }
  }
  render();
  document.fonts
    .load("62px Outbreak")
    .then(() => {
      if (!disposed) render();
    })
    .catch(() => {});
  let ctx,
    master,
    on = false,
    busy = false,
    position = 0;
  const wheel = $("wheel"),
    spin = $("spin"),
    time = $("time"),
    line = $("line");
  function setSound(enabled) {
    on = enabled;
    if (master) master.gain.value = on ? 1 : 0;
  }
  function unlock() {
    try {
      if (!ctx) {
        ctx = new AudioContext();
        master = ctx.createGain();
        master.connect(ctx.destination);
      }
      ctx.resume();
      master.gain.value = on ? 1 : 0;
    } catch {}
  }
  function note(f, end, length, volume, delay = 0, type = "sine") {
    if (!ctx || !on) return;
    let o = ctx.createOscillator(),
      v = ctx.createGain(),
      t = ctx.currentTime + delay;
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(end, t + length);
    v.gain.setValueAtTime(0.0001, t);
    v.gain.exponentialRampToValueAtTime(volume, t + 0.008);
    v.gain.exponentialRampToValueAtTime(0.0001, t + length);
    o.connect(v).connect(master);
    o.start(t);
    o.stop(t + length);
  }
  // Keep a separate shuffled bag for each survival time.
  const bags = new Map();
  function nextJoke(index) {
    const [label, ...jokes] = data[index],
      key = "spincult:zombie:v2:" + label;
    let bag = bags.get(label);
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (
        saved &&
        Array.isArray(saved.left) &&
        saved.left.every(
          (i) => Number.isInteger(i) && i >= 0 && i < jokes.length,
        )
      )
        bag = saved;
    } catch {}
    if (!bag) bag = { left: [], last: -1 };
    if (!bag.left.length) bag.left = jokes.map((_, i) => i);
    const choices = bag.left.filter((i) => i !== bag.last);
    const pool = choices.length ? choices : bag.left;
    bag.last = pool[Math.floor(Math.random() * pool.length)];
    bag.left = bag.left.filter((i) => i !== bag.last);
    bags.set(label, bag);
    try {
      localStorage.setItem(key, JSON.stringify(bag));
    } catch {}
    return jokes[bag.last];
  }
  function play() {
    if (busy) return;
    busy = spin.disabled = wheel.disabled = true;
    unlock();
    root.classList.remove("dead");
    let n;
    do {
      n = crypto.getRandomValues(new Uint8Array(1))[0];
    } while (n >= 240);
    const index = n % N,
      from = position,
      to = from + 5 * N + ((N - index - from) % N),
      start = performance.now(),
      duration = matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 1
        : 4900;
    let tick = from,
      last = 0;
    spin.textContent = "RUN!";
    time.textContent = "Stay quiet";
    line.textContent = "Something is moving out there…";
    note(215, 39, 2, 0.12, 0, "triangle");
    function frame(now) {
      const p = Math.min(1, Math.max(0, (now - start) / duration)),
        x = to - (to - from) * (1 - p) ** 3;
      face.style.transform = "rotate(" + (x * 360) / N + "deg)";
      if (Math.round(x) !== tick && now - last > 45) {
        tick = Math.round(x);
        last = now;
        note(820, 129, 0.085, 0.075, 0, "triangle");
      }
      if (p < 1) {
        raf = requestAnimationFrame(frame);
        return;
      }
      position = to % N;
      const [label] = data[index],
        forever = label === "FOREVER";
      time.textContent = forever ? "FOREVER" : "You survived " + label;
      line.textContent = "…";
      note(135, 45, 0.4, 0.32);
      note(111, 50, 0.42, 0.25, 0.19);
      record("wheel_spin", "zombie-survival-wheel");
      timer = setTimeout(
        () => {
          line.textContent = nextJoke(index);
          if (forever) {
            root.classList.add("dead");
            note(89, 31, 1.8, 0.085, 0, "sawtooth");
            note(177, 53, 1.6, 0.06, 0.02, "triangle");
          } else {
            note(232, 96, 0.8, 0.14, 0, "triangle");
            note(219, 79, 0.9, 0.09, 0.04, "triangle");
          }
          busy = spin.disabled = wheel.disabled = false;
          spin.textContent = "TRY AGAIN";
        },
        forever ? 1450 : 390,
      );
    }
    raf = requestAnimationFrame(frame);
  }
  spin.onclick = wheel.onclick = play;

  function keyboard(e) {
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
      if (!e.repeat) play();
    }
  }
  document.addEventListener("keydown", keyboard);
  return {
    setSound,
    dispose() {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      wheel.onclick = spin.onclick = null;
      document.removeEventListener("keydown", keyboard);
      ctx?.close();
    },
  };
}
export default function Zombie({ sound }) {
  const ref = useRef(null),
    game = useRef(null);
  useEffect(() => {
    const instance = mount(ref.current);
    game.current = instance;
    return () => instance.dispose();
  }, []);
  useEffect(() => {
    game.current.setSound(sound);
  }, [sound]);
  return (
    <div ref={ref} className="outbreak">
      <canvas id="sky" aria-hidden="true" />
      <p>How long would you survive a zombie apocalypse?</p>
      <button id="wheel" aria-label="Spin the zombie survival wheel">
        <span
          style={{ display: "block", overflow: "hidden", borderRadius: "50%" }}
        >
          <canvas id="face" width="1600" height="1600"></canvas>
        </span>
        <svg id="tip" viewBox="0 0 60 74">
          <path
            d="M3 4H57L30 71Z"
            fill="#9d150e"
            stroke="#f88c57"
            strokeWidth="3"
          />
          <path
            d="M5 5H55L47 23L45 14L39 30L36 18L32 44L25 20L22 28L18 13L15 25Z"
            fill="#ffdb39"
          />
          <path d="M7 6H49L13 12Z" fill="#fff3ba" />
        </svg>
      </button>
      <div id="msg" aria-live="polite" aria-atomic="true">
        <div id="time">Outbreak detected</div>
        <div id="line">Spin to find out how long you last.</div>
      </div>
      <button id="spin">SPIN</button>
    </div>
  );
}
