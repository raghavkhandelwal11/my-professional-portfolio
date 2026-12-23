export const TAU = Math.PI * 2;
export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const lerp = (a: number, b: number, m: number) => a + (b - a) * m;

export function smooth(from: number, to: number, v: number) {
  const x = clamp((v - from) / (to - from));
  return x * x * (3 - 2 * x);
}

export const bell = (x: number, centre: number, width: number) =>
  Math.exp(-(((x - centre) / width) ** 2));

/** Repeatable pseudo-random number in 0..1, so every visitor sees the same drawing. */
export function rand(n: number) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/** Irregular but continuous, roughly -1..1. Cheaper than real noise and good enough for ink. */
export function rough(x: number, t: number, seed = 0) {
  const s = seed * 1.7;
  return (
    Math.sin(x * 23.1 + t * 1.3 + s) * 0.34 +
    Math.sin(x * 41.7 - t * 2.1 + s * 2.3) * 0.28 +
    Math.sin(x * 79.3 + t * 3.7 + s * 0.7) * 0.22 +
    Math.sin(x * 143.9 - t * 5.2 + s * 3.1) * 0.16
  );
}
