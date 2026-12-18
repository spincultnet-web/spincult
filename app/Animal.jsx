"use client";
import { useEffect, useRef } from "react";
import { record } from "./Tracking";
import "./animal.css";

const data = [
  [
    "Cat",
    "You finally own a home. Two humans live there and pay for it.",
    "Nine lives. Still afraid of the vacuum.",
    "You sleep 16 hours a day. Somehow you’re exhausted.",
  ],
  [
    "Panda",
    "You’re in charge of saving your species. No pressure.",
    "You eat for 14 hours a day and everyone thinks you’re adorable.",
    "You tried a new diet. It’s bamboo again.",
  ],
  [
    "Frog",
    "Someone kissed you. Now you both have trust issues.",
    "Your entire dating strategy is yelling into a pond.",
    "You finally have a pool. There’s a heron in it.",
  ],
  [
    "Rabbit",
    "You blinked. Now you have 47 cousins.",
    "You can hear a carrot being peeled three gardens away.",
    "You’re a magician’s assistant. You live in a hat.",
  ],
  [
    "Lion",
    "You’re king of the jungle. The kids still climb all over you.",
    "Your roar carries for miles. So does your snoring.",
    "You spend all morning on your hair. Then it rains.",
  ],
  [
    "Koala",
    "You sleep 20 hours a day. Your dream job finally exists.",
    "You hugged a tree in your last life. It got serious.",
    "You moved to Australia and never left the first tree.",
  ],
  [
    "Penguin",
    "You’re dressed for a black-tie event. It’s a school trip.",
    "You proposed with a pebble. She picked the guy with two.",
    "You’re a bird. Your first flying lesson is underwater.",
  ],
  [
    "Pig",
    "Your only job is to find truffles. Nobody said you could keep them.",
    "You paid for a mud bath in your last life. Now it’s free.",
    "You’re smarter than the dog. He gets the couch.",
  ],
  [
    "Fox",
    "You got into the henhouse. It was a tiny Airbnb.",
    "Everyone thinks you’re clever. You just got stuck in a fence.",
    "You spent all night hunting. Breakfast is a stolen sandwich.",
  ],
  [
    "Owl",
    "You work nights again. Apparently that carries over.",
    "Everyone asks you for advice. You just keep saying “Who?”",
    "You can turn your head 270 degrees. Still missed the mouse.",
  ],
  [
    "Dog",
    "Your best friend left for five minutes. It’s been seven years.",
    "You finally catch the car. Now what?",
    "You hear “Who’s a good boy?” You’ve trained for this.",
  ],
  [
    "Tiger",
    "You’re a 500-pound cat. The cardboard box still wins.",
    "Your stripes are unique. The zoo calls you Tiger 2.",
    "You finally love swimming. Now everyone calls you a weird cat.",
  ],
  [
    "Monkey",
    "You invented a tool. Your brother ate it.",
    "You wanted a job with more freedom. Now you work for peanuts.",
    "You stole a tourist’s phone. Face ID worked.",
  ],
  [
    "Cow",
    "You have four stomach compartments. Still room for dessert.",
    "Your best friend got a bell. So much for sneaking out.",
    "Your new job is turning grass into ice cream.",
  ],
  [
    "Bear",
    "You go to bed in November and skip straight to spring.",
    "You woke up after five months. Someone ate your porridge.",
    "You just wanted honey. The bees requested a meeting.",
  ],
  [
    "Raccoon",
    "You wear a mask, work nights and eat out of bins. Glamorous.",
    "You finally have tiny hands. Time to open every trash can.",
    "You washed your cotton candy. It’s gone.",
  ],
];
function mount(root) {
  let raf,
    disposed = false;
  const $ = (id) => root.querySelector("#" + id),
    face = $("face"),
    tau = Math.PI * 2,
    N = data.length,
    d = tau / N;
  let g = face.getContext("2d");
  const ink = "#20182c",
    cream = "#fff0ce",
    white = "#fffcf2";
  function oval(x, y, a, b, c, s = 0, rot = 0) {
    g.beginPath();
    g.ellipse(x, y, a, b, rot, 0, tau);
    g.fillStyle = c;
    g.fill();
    if (s) {
      g.lineWidth = s;
      g.strokeStyle = ink;
      g.stroke();
    }
  }
  function path(p, c, s = 0) {
    const v = new Path2D(p);
    if (c) {
      g.fillStyle = c;
      g.fill(v);
    }
    if (s) {
      g.strokeStyle = ink;
      g.lineWidth = s;
      g.stroke(v);
    }
  }
  function both(fn) {
    g.save();
    fn();
    g.scale(-1, 1);
    fn();
    g.restore();
  }
  function star(x, y, r, c) {
    g.save();
    g.translate(x, y);
    g.scale(r, r);
    path("M0 -1Q.1 -.1 1 0Q.1 .1 0 1Q-.1 .1 -1 0Q-.1 -.1 0 -1", c);
    g.restore();
  }
  function animal(i) {
    g.save();
    g.lineJoin = g.lineCap = "round";
    const fur = [
      "#f4af61",
      white,
      "#8dde60",
      "#fff4ec",
      "#ffc455",
      "#a0b7cd",
      "#24253e",
      "#ff9ca2",
      "#f77737",
      "#b47455",
      "#edb568",
      "#ff9d32",
      "#a9643a",
      white,
      "#ae6944",
      "#a6b0bd",
    ][i];
    if (i === 3) {
      g.scale(0.86, 0.86);
      g.translate(0, 22);
    }
    if (i === 4) {
      for (let j = 0; j < 12; j++) {
        g.rotate(tau / 12);
        oval(0, 56, 32, 31, "#af4925", 5);
      }
      oval(0, 0, 71, 71, "#af4925");
      g.scale(0.84, 0.84);
    }
    both(() => {
      if ([0, 8, 11, 15, 9].includes(i)) {
        path("M23 -38 Q67 -95 71 -68 L68 -2Z", fur, 6);
        path("M37 -38L63 -64L60 -22Z", i === 15 ? ink : "#f99084");
      }
      if ([1, 4, 5, 7, 12, 14].includes(i)) {
        let r = i === 5 ? 34 : 25;
        oval(
          i === 12 ? 65 : 53,
          i === 12 ? 2 : -40,
          r,
          r,
          i === 1 ? ink : fur,
          6,
        );
        if (i !== 1)
          oval(
            i === 12 ? 66 : 53,
            i === 12 ? 3 : -40,
            r * 0.62,
            r * 0.63,
            i === 14 ? "#6c392e" : "#f69d89",
          );
      }
      if (i === 3) {
        oval(32, -62, 21, 59, fur, 6, 0.22);
        oval(32, -65, 11, 43, "#ffb0ac", 0, 0.22);
      }
      if (i === 10) oval(62, -5, 24, 55, "#8f4e36", 6, -0.26);
      if (i === 13) {
        path("M30 -39Q54 -93 51 -78Q51 -54 69 -46L54 -23Z", "#ffe494", 5);
        oval(65, -25, 27, 15, "#eeaba2", 6, 0.22);
      }
    });
    oval(0, 4, i === 4 ? 71 : 69, i === 6 ? 74 : 61, fur, 6);
    if (i === 2) {
      both(() => oval(37, -34, 29, 30, fur, 5));
      oval(0, 9, 65, 48, fur);
      oval(0, 36, 49, 22, "#d9f695");
    }
    if (i === 12) oval(0, 27, 49, 32, "#ffcb94");
    if (i === 13 || i === 10)
      oval(-29, -9, 29, 34, i === 13 ? "#413746" : "#9d5736", 0, 0.37);
    both(() => {
      if (i === 1) oval(30, -3, 20, 26, ink, 0, -0.52);
      if (i === 15) path("M5 -6Q32 -38 64 -19Q60 25 14 25Z", "#343047");
      if (i === 8) path("M0 26 Q34 5 64 7 Q51 58 0 60Z", cream);
      if ([6, 9, 12].includes(i))
        oval(24, 5, 33, 40, i === 12 ? "#ffcb94" : cream);
      if (i === 0 || i === 11) {
        path(
          "M-7 -53L0 -29L7 -53M16 -50L19 -29L29 -47M65 6L43 14L62 19M60 24L39 26L54 33",
          "#813619",
        );
      }
      let x = i === 2 ? 37 : 28,
        y = i === 2 ? -34 : 0;
      if (i === 2 || i === 9) oval(x, y, 21, 21, white, 3);
      if (i === 1 || i === 15) oval(x, y, 11, 13, white);
      oval(x, y, i === 9 ? 15 : 9, i === 9 ? 16 : 11, ink);
      oval(x - 3, y - 4, 3.8, 4, white);
      if (![13, 15, 11].includes(i)) oval(46, 17, 9, 5, "#ff8985");
    });
    if ([7, 13].includes(i)) {
      oval(0, 30, i === 7 ? 34 : 49, 25, "#ff9b9e", 5);
      both(() => oval(15, 29, 5, 9, "#803744"));
    } else if (i === 2) path("M-24 7Q0 34 24 7", null, 5);
    else if (i === 9 || i === 6) path("M-16 20Q0 8 16 20L0 39Z", "#ffb433", 4);
    else if (i === 5) oval(0, 13, 15, 22, ink);
    else if (i === 12) path("M-15 24Q0 42 17 20", null, 5);
    else {
      oval(0, 29, 30, 22, cream);
      if (i === 10) oval(0, 42, 10, 14, "#f87878", 4);
      path("M-17 30Q-8 40 0 28Q9 40 17 30M0 28V21", null, 4);
      oval(0, 19, 12, 8, i === 3 ? "#d26b79" : ink);
    }
    g.restore();
  }
  function backdrop() {
    const c = $("stars");
    g = c.getContext("2d");
    c.width = c.clientWidth;
    c.height = c.clientHeight;
    let seed = 68;
    const rand = () =>
      (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
    for (let i = 0; i < (c.clientWidth * c.clientHeight) / 2100; i++) {
      let x = rand() * c.clientWidth,
        y = rand() * c.clientHeight;
      if (i % 16 === 0) star(x, y, 3 + rand() * 7, "#ffe899aa");
      else oval(x, y, rand() * 1.7, 1.3, "#ecddff88");
    }
  }
  function hub(i) {
    g = $("center").getContext("2d");
    g.setTransform(1, 0, 0, 1, 224, 224);
    g.clearRect(-224, -224, 448, 448);
    for (let [r, c] of [
      [221, "#fcdc8d"],
      [212, "#32154f"],
      [198, "#bc7f55"],
      [193, "#1b1438"],
    ])
      oval(0, 0, r, r, c);
    for (let j = 0; j < 16; j++) {
      g.rotate(d);
      star(0, 171, j % 4 ? 6 : 14, "#ffe4a3");
    }
    if (i !== undefined) {
      g.scale(1.65, 1.65);
      animal(i);
      return;
    }
    for (let k of [-1, 1]) {
      oval(k * 87, -32, 23, 35, "#ffd77b", 0, k * 0.46);
      oval(k * 32, -78, 25, 38, "#ffedab", 0, k * 0.21);
    }
    path(
      "M0 -19C-52 -19 -122 72 -73 92C-44 105 -23 81 0 81C23 81 44 105 73 92C122 72 52 -19 0 -19",
      "#ffdb84",
    );
    star(0, 36, 25, "#6d4266");
  }
  function render() {
    g = face.getContext("2d");
    g.setTransform(1, 0, 0, 1, 800, 800);
    const rim = g.createLinearGradient(-360, -740, 350, 740);
    ["#fff0ab", "#ba743c", "#ffdf81", "#fff7cc", "#b37941", "#ffdf8d"].forEach(
      (v, i) => rim.addColorStop(i / 5, v),
    );
    oval(0, 0, 792, 792, rim);
    oval(0, 0, 777, 777, "#19152e");
    oval(0, 0, 744, 744, rim);
    const colors = ["#247676", "#503a8c", "#9a425e", "#304e91"];
    data.forEach(([label], i) => {
      g.save();
      g.rotate(i * d);
      let grad = g.createLinearGradient(0, -205, 0, -739);
      grad.addColorStop(0, "#1d1036");
      grad.addColorStop(0.83, colors[i % 4]);
      grad.addColorStop(1, "#211634");
      g.beginPath();
      g.moveTo(0, 0);
      g.arc(0, 0, 737, -Math.PI / 2 - d / 2, -Math.PI / 2 + d / 2);
      g.closePath();
      g.fillStyle = grad;
      g.fill();
      g.lineWidth = 3;
      g.strokeStyle = "#ffdc96";
      g.stroke();
      star(0, -758, 14, "#ffdc87");
      oval(0, -271, 6, 6, "#ffeaba");
      g.save();
      g.translate(0, -604);
      g.scale(1.24, 1.24);
      animal(i);
      g.restore();
      g.translate(0, -402);
      g.rotate(-Math.PI / 2);
      g.fillStyle = "#fffae9";
      g.font = "49px Moon,Arial";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(label, 0, 2, 195);
      g.restore();
    });
  }

  const observer = new ResizeObserver(backdrop);
  observer.observe(root.parentElement);
  backdrop();
  hub();
  render();
  document.fonts
    .load("49px Moon")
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
      key = "spincult:animal:v1:" + label;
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
    hub();
    const n = crypto.getRandomValues(new Uint8Array(1))[0];
    const index = n % N,
      from = position,
      to = from + 5 * N + ((N - index - from) % N),
      start = performance.now(),
      duration = matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 1
        : 4900;
    let tick = from,
      last = 0;
    spin.textContent = "SPINNING";
    time.textContent = "Reading the stars…";
    line.textContent = "";
    note(330, 660, 0.6, 0.08);
    function frame(now) {
      const p = Math.min(1, Math.max(0, (now - start) / duration)),
        x = to - (to - from) * (1 - p) ** 3;
      face.style.transform = "rotate(" + (x * 360) / N + "deg)";
      if (Math.round(x) !== tick && now - last > 45) {
        tick = Math.round(x);
        last = now;
        const f = [523, 587, 659, 784, 880][tick % 5];
        note(f, f, 0.16, 0.055);
      }
      if (p < 1) {
        raf = requestAnimationFrame(frame);
        return;
      }
      position = to % N;
      const label = data[index][0];
      hub(index);
      record("wheel_spin", "next-life-wheel");
      time.textContent =
        "You’re " +
        (label === "Owl" ? "an " : "a ") +
        label.toLowerCase() +
        "!";
      line.textContent = nextJoke(index);
      [523, 659, 784, 1046].forEach((f, i) =>
        note(f, f, 0.55, 0.12, i * 0.086),
      );
      if (duration > 1)
        $("center").animate(
          [
            { transform: "scale(.86)" },
            { transform: "scale(1.09)" },
            { transform: "scale(1)" },
          ],
          { duration: 420 },
        );
      busy = spin.disabled = wheel.disabled = false;
      spin.textContent = "SPIN AGAIN";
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

      wheel.onclick = spin.onclick = null;
      document.removeEventListener("keydown", keyboard);
      ctx?.close();
    },
  };
}
export default function Animal({ sound }) {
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
    <div ref={ref} className="nextLife">
      <canvas id="stars" aria-hidden="true" />
      <p>
        What animal are you <em>in your next life?</em>
      </p>
      <button id="wheel" aria-label="Spin the animal wheel">
        <span className="circle">
          <canvas id="face" width="1600" height="1600"></canvas>
        </span>
        <canvas id="center" width="448" height="448"></canvas>
        <svg id="tip" viewBox="0 0 60 74">
          <path
            d="M3 5H57L30 71Z"
            fill="#ffb222"
            stroke="#351831"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M8 8H52L30 22Z" fill="#fff3ba" />
          <path d="M30 22L52 8L30 64Z" fill="#ffda40" />
        </svg>
      </button>
      <div id="msg" aria-live="polite" aria-atomic="true">
        <div id="time">16 possible lives</div>
        <div id="line">One spin. A whole new set of problems.</div>
      </div>
      <button id="spin">SPIN</button>
    </div>
  );
}
