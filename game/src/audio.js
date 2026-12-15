// Tiny WebAudio sound effects — chimes, buzzes and a win jingle, all synthesised.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = "sine", gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

// A bright two-note chime; pitch climbs with the player's streak.
export function playFound(streak) {
  const base = 660 + Math.min(streak, 8) * 45;
  tone(base, 0, 0.22, "sine", 0.18);
  tone(base * 1.5, 0.09, 0.3, "sine", 0.16);
  tone(base * 2, 0.18, 0.34, "triangle", 0.1);
}

export function playWrong() {
  tone(165, 0, 0.24, "sawtooth", 0.07);
  tone(147, 0.05, 0.26, "sawtooth", 0.06);
}

export function playHint() {
  tone(880, 0, 0.16, "triangle", 0.12);
  tone(1175, 0.12, 0.24, "triangle", 0.12);
}

export function playClick() {
  tone(520, 0, 0.08, "triangle", 0.08);
}

export function playWin() {
  [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.14, 0.42, "triangle", 0.15));
}

export function playLose() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.2, 0.4, "triangle", 0.12));
}
