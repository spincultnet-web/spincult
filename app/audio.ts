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

// A short bell flourish with one quieter reflection, independent of the answer.
export function magicChime() {
  const ctx = context;
  if (!ctx || ctx.state !== "running") return;
  const output = ctx.createGain();
  output.connect(ctx.destination);
  const now = ctx.currentTime;
  const notes = [659.25, 987.77, 1318.51];
  for (const [i, hz] of notes.entries()) {
    for (const echo of [false, true]) {
      const start = now + i * 0.09 + (echo ? 0.31 : 0);
      const end = start + 0.9 - i * 0.08;
      const osc = ctx.createOscillator();
      const envelope = ctx.createGain();
      osc.frequency.setValueAtTime(hz, start);
      envelope.gain.setValueAtTime(0, start);
      envelope.gain.linearRampToValueAtTime(
        (echo ? 0.011 : 0.047) * (1 - i * 0.15),
        start + 0.008,
      );
      envelope.gain.exponentialRampToValueAtTime(0.00001, end);
      osc.connect(envelope).connect(output);
      osc.start(start);
      osc.stop(end);
    }
  }
  return () => output.gain.setTargetAtTime(0, ctx.currentTime, 0.005);
}
