// Tiny synthesized chimes — no audio files, no network.
let ctx = null;
export function ensureAudio() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type = "sine", gain = 0.12) {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur + 0.05);
}
export const sfx = {
  found(combo = 0) { const base = 660 * Math.pow(1.059, Math.min(combo, 8)); tone(base, 0, 0.22); tone(base * 1.5, 0.07, 0.3); },
  wrong() { tone(196, 0, 0.2, "triangle", 0.1); tone(185, 0.09, 0.24, "triangle", 0.09); },
  hint() { tone(880, 0, 0.18); tone(1174, 0.1, 0.26); },
  clear() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.4)); },
  win() { [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.13, 0.5)); },
  click() { tone(440, 0, 0.07, "triangle", 0.05); },
};
