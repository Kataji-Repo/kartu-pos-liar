// Small synthesized sounds: a stamp thump for a find, a soft paper
// rustle for a miss, and a little post-horn arpeggio when a card ships.
// No audio files, so the game stays fully offline.

let context = null;
let enabled = true;

function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
  }
  if (context.state === "suspended") context.resume();
  return context;
}

function tone(freq, start, duration, type = "sine", volume = 0.16) {
  const ctx = ensureContext();
  if (!ctx || !enabled) return;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  const at = ctx.currentTime + start;
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(freq, at);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(at);
  oscillator.stop(at + duration + 0.05);
}

export function playFind(combo) {
  const base = 523 * Math.pow(1.059, Math.min(combo - 1, 7));
  tone(base, 0, 0.16, "triangle", 0.2);
  tone(base * 1.5, 0.07, 0.22, "triangle", 0.18);
  tone(140, 0, 0.12, "sine", 0.22);
}

export function playMiss() {
  tone(196, 0, 0.18, "sawtooth", 0.05);
  tone(165, 0.09, 0.22, "sawtooth", 0.045);
}

export function playHint() {
  tone(880, 0, 0.14, "sine", 0.1);
  tone(1175, 0.1, 0.2, "sine", 0.1);
}

export function playComplete() {
  [392, 523, 659, 784].forEach((freq, i) => tone(freq, i * 0.13, 0.34, "triangle", 0.18));
}

export function playTimeUp() {
  [330, 262, 196].forEach((freq, i) => tone(freq, i * 0.18, 0.3, "triangle", 0.14));
}

export function setSoundEnabled(value) {
  enabled = value;
  return enabled;
}

export function soundEnabled() {
  return enabled;
}
