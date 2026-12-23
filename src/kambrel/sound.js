// ─── DECK SOUNDS ──────────────────────────────────────────────────────────────
// A few soft, short sounds (public/sound/*.wav), used sparingly by the slides.
// Off by default; the presenter turns them on with auto-play or the Sound button.
// Slides call play('ping') and never worry about whether sound is on.

const BASE = import.meta.env.BASE_URL || './';
const NAMES = ['ping', 'tick', 'resolve'];
let ctx = null;
let enabled = false;
const buffers = {};

async function load() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  await Promise.all(NAMES.map(async (n) => {
    if (buffers[n]) return;
    const res = await fetch(`${BASE}sound/${n}.wav`);
    buffers[n] = await ctx.decodeAudioData(await res.arrayBuffer());
  }));
}

export function setSoundOn(on) {
  enabled = on;
  if (on) { load().catch(() => {}); ctx?.resume?.(); }
}
export const soundOn = () => enabled;

// Founder 2026-12-22: too many sounds, and too loud. Only calls marked
// { keep: true } play (today: the opening notifications), very quietly (founder 12-23: "a hint of volume"), with a low, soft ping.
// To bring a slide's sound back, add keep: true to its play() call.
const MASTER = 0.12;

// gain 0-1, rate changes pitch slightly (1 = as recorded)
export function play(name, { gain = 0.35, rate = 1, keep = false } = {}) {
  if (!keep) return;
  gain *= MASTER;
  if (typeof window !== 'undefined') (window.__kSoundLog ||= []).push({ name, gain, rate, t: Date.now() });
  if (!enabled || !ctx || !buffers[name]) return;
  const src = ctx.createBufferSource();
  src.buffer = buffers[name];
  src.playbackRate.value = rate;
  const g = ctx.createGain();
  g.gain.value = gain;
  src.connect(g).connect(ctx.destination);
  src.start();
}
