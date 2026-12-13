let context: AudioContext | undefined;
export function unlock() {
  try {
    context ??= new AudioContext();
    if (context.state === "suspended") void context.resume().catch(() => {});
  } catch {
    /* Audio is optional. */
  }
}
export function tone(stop = false) {
  const ctx = context;
  if (!ctx || ctx.state !== "running") return;
  const t = ctx.currentTime,
    duration = stop ? 0.26 : 0.025;
  const osc = ctx.createOscillator(),
    gain = ctx.createGain();
  osc.type = stop ? "sine" : "triangle";
  osc.frequency.setValueAtTime(stop ? 880 : 1300, t);
  if (!stop) osc.frequency.exponentialRampToValueAtTime(420, t + duration);
  gain.gain.setValueAtTime(stop ? 0.065 : 0.045, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + duration);
}
