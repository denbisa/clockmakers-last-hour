// Synthesized WebAudio: clicks, chimes, clock ticks. No audio files.
let ctx = null, muted = false;
export function setMuted(m) { muted = m; }
function ac() { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx; }
function tone(freq, dur = .15, type = 'sine', gain = .12, when = 0) {
  if (muted) return;
  try {
    const a = ac(), o = a.createOscillator(), g = a.createGain(), t = a.currentTime + when;
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + .02);
  } catch (e) { /* audio is optional */ }
}
export const sfx = {
  click: () => tone(620, .06, 'triangle', .06),
  pickup: () => { tone(880, .12, 'sine', .1); tone(1320, .16, 'sine', .08, .07); },
  unlock: () => { tone(440, .1, 'square', .05); tone(660, .14, 'square', .05, .09); tone(990, .22, 'sine', .1, .18); },
  denied: () => tone(160, .22, 'sawtooth', .06),
  keypad: () => tone(1040, .07, 'square', .045),
  chime: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, .7, 'sine', .11, i * .22)),
  creak: () => tone(98, .5, 'sawtooth', .05),
  win: () => [392, 523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, .8, 'sine', .12, i * .16)),
};
