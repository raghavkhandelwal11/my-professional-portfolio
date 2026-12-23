import { lerp, rand } from "./maths.ts";

/**
 * A neural network small enough to draw: one input, two layers of twelve tanh
 * neurons, one output. It learns a line from evenly spaced samples of it, using
 * plain backpropagation with the Adam update rule.
 */
export const SIZE = 12;
export const SAMPLES = 72;
/** Where each group of weights starts in the flat list. */
export const AT = {
  w1: 0,
  b1: SIZE,
  w2: 2 * SIZE,
  b2: 2 * SIZE + SIZE * SIZE,
  w3: 3 * SIZE + SIZE * SIZE,
  b3: 4 * SIZE + SIZE * SIZE,
};
export const WEIGHTS = AT.b3 + 1;

export type Net = {
  p: Float64Array;
  /** Activations of the two layers after the last `run`. */
  a1: Float64Array;
  a2: Float64Array;
  grad: Float64Array;
  mean: Float64Array;
  spread: Float64Array;
  step: number;
  /** Typical miss after the last step, as a share of the full height. */
  miss: number;
};

export function createNet(seed = 0): Net {
  const p = new Float64Array(WEIGHTS);
  const r = (i: number) => rand(seed * 977 + i + 1) * 2 - 1;
  for (let i = 0; i < SIZE; i++) {
    // Each first-layer neuron starts out watching a different part of the line.
    const w = (i % 2 ? -1 : 1) * lerp(3, 7, rand(seed * 977 + i + 500));
    p[AT.w1 + i] = w;
    p[AT.b1 + i] = -w * lerp(-1, 1, (i + 0.5) / SIZE);
    p[AT.w3 + i] = r(i + 700) * 0.5;
  }
  for (let i = 0; i < SIZE * SIZE; i++) p[AT.w2 + i] = r(i + 100) * 0.7;
  return {
    p,
    a1: new Float64Array(SIZE),
    a2: new Float64Array(SIZE),
    grad: new Float64Array(WEIGHTS),
    mean: new Float64Array(WEIGHTS),
    spread: new Float64Array(WEIGHTS),
    step: 0,
    miss: 1,
  };
}

/** The network's height at x, both in -1..1. */
export function run({ p, a1, a2 }: Net, x: number) {
  for (let i = 0; i < SIZE; i++) a1[i] = Math.tanh(p[AT.w1 + i]! * x + p[AT.b1 + i]!);
  let y = p[AT.b3]!;
  for (let j = 0; j < SIZE; j++) {
    let s = p[AT.b2 + j]!;
    for (let i = 0; i < SIZE; i++) s += p[AT.w2 + j * SIZE + i]! * a1[i]!;
    a2[j] = Math.tanh(s);
    y += p[AT.w3 + j]! * a2[j]!;
  }
  return y;
}

export const sampleX = (i: number) => (i / (SAMPLES - 1)) * 2 - 1;

/** A new line to learn. The weights stay, so it bends from what it already knows. */
export function restart(net: Net) {
  net.step = 0;
  net.mean.fill(0);
  net.spread.fill(0);
}

/** One round of learning: compare every sample, then nudge every weight. */
export function learn(net: Net, target: Float64Array) {
  const { p, a1, a2, grad, mean, spread } = net;
  grad.fill(0);
  let sum = 0;
  for (let n = 0; n < SAMPLES; n++) {
    const x = sampleX(n);
    const err = run(net, x) - target[n]!;
    sum += err * err;
    const e = (2 * err) / SAMPLES;
    grad[AT.b3]! += e;
    for (let j = 0; j < SIZE; j++) {
      grad[AT.w3 + j]! += e * a2[j]!;
      const d2 = e * p[AT.w3 + j]! * (1 - a2[j]! ** 2);
      grad[AT.b2 + j]! += d2;
      for (let i = 0; i < SIZE; i++) {
        const w = AT.w2 + j * SIZE + i;
        grad[w]! += d2 * a1[i]!;
        const d1 = d2 * p[w]! * (1 - a1[i]! ** 2);
        grad[AT.w1 + i]! += d1 * x;
        grad[AT.b1 + i]! += d1;
      }
    }
  }
  net.step++;
  net.miss = Math.sqrt(sum / SAMPLES) / 2;
  const rate = 0.014 / (1 + net.step / 900);
  const c1 = 1 - 0.9 ** net.step;
  const c2 = 1 - 0.999 ** net.step;
  for (let i = 0; i < WEIGHTS; i++) {
    const g = grad[i]!;
    mean[i] = 0.9 * mean[i]! + 0.1 * g;
    spread[i] = 0.999 * spread[i]! + 0.001 * g * g;
    p[i]! -= (rate * (mean[i]! / c1)) / (Math.sqrt(spread[i]! / c2) + 1e-8);
  }
}

export type Preset = "pulse" | "wave" | "step";

const bell = (x: number, at: number, w: number) => Math.exp(-(((x - at) / w) ** 2));
const shapes: Record<Preset, (x: number) => number> = {
  pulse: (x) => bell(x, 0.05, 0.13) * 0.95 - bell(x, -0.2, 0.12) * 0.42 - bell(x, 0.31, 0.13) * 0.46 + bell(x, -0.62, 0.13) * 0.2 + bell(x, 0.7, 0.14) * 0.28 - 0.1,
  wave: (x) => Math.sin(x * Math.PI * 2) * 0.72,
  step: (x) => (x < -0.4 ? -0.6 : x < 0.3 ? 0.1 : 0.7),
};

export const presetLine = (name: Preset) => Float64Array.from({ length: SAMPLES }, (_, i) => shapes[name](sampleX(i)));
