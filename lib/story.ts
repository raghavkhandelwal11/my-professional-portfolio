import { bell, clamp, lerp, rand, rough, smooth, TAU } from "./maths";
import type { Tone } from "./palette";

/**
 * The story is one line that keeps changing. Every beat describes the same
 * bundle of traces, so any beat can turn into the next one.
 * y runs from -1 (top) to 1 (bottom) of the drawing area.
 */
export type Beat = {
  id: string;
  label: string;
  when: string;
  title: string;
  body: string;
};

export const beats: Beat[] = [
  {
    id: "noise",
    label: "Noise",
    when: "2021",
    title: "It starts as noise.",
    body: "I studied electronics and communication at VIT Bhopal. A signal never arrives clean. It comes buried in noise, and the job is to get it out. I still think about software that way.",
  },
  {
    id: "signal",
    label: "Signal",
    when: "January 2023",
    title: "Then it locks.",
    body: "I joined Virtual Labs at IIT Bombay to build lab simulations: real experiments that run in a browser, for students who may never touch the equipment. I’ve built the interface for more than 180 of them.",
  },
  {
    id: "learners",
    label: "Learners",
    when: "Across India",
    title: "One line becomes many.",
    body: "Over a million learners have used them in workshops. At that size you stop building pages and start building the thing that builds pages, so I designed the framework that every new experiment plugs into.",
  },
  {
    id: "offline",
    label: "Offline",
    when: "Low-signal regions",
    title: "The network drops. The work doesn’t.",
    body: "Some of the people we build for have no steady connection. I shipped apps that keep going without one, for CSIR’s Jigyasa programme (120K+ teachers and students) and for Ayushman Bharat.",
  },
  {
    id: "answer",
    label: "Answer",
    when: "Live in production",
    title: "One answer should stand out.",
    body: "I built the outreach portal’s support assistant alone: 105 entries of knowledge, a ranking engine, and a rule that matters more than both. When it isn’t sure, it hands you to a person.",
  },
  {
    id: "agents",
    label: "Agents",
    when: "Siliconia, 2026",
    title: "Many hands, one gate.",
    body: "I wrote the specs, then ran coding agents in parallel to build a full marketplace. Each had one task, its own copy of the code and the same contract. Nothing got through without passing the tests. 70+ pull requests later, it was live.",
  },
  {
    id: "next",
    label: "Next",
    when: "Now",
    title: "The pen is still moving.",
    body: "I’m learning LLM APIs, embeddings and how to measure whether retrieval really works. I’m looking for a team with hard problems and high standards to draw the next part with.",
  },
];

export const LINES = 24;
const LANES = 6;
const GATE = 0.7;

/** 0, 1, -1, 2, -2 … so line 0 sits in the middle and the rest fan out around it. */
const row = (i: number) => (i % 2 ? (i + 1) / 2 : -i / 2) / (LINES / 2);

type Point = { y: number; a: number };
type State = {
  at: (i: number, x: number, t: number) => Point;
  /** How much of the middle is drawn as dots, not ink. */
  gap?: number;
  gate?: number;
  /** Where the pen has got to, 0..1. */
  reach?: number;
};

const solo = (i: number) => (i === 0 ? 1 : 0);
const wave = (x: number, t: number) => Math.sin(TAU * (2.4 * x - 0.22 * t));

const states: State[] = [
  { at: (i, x, t) => ({ y: rough(x, t) * 0.55 * smooth(0, 0.08, x), a: solo(i) }) },
  { at: (i, x, t) => ({ y: wave(x, t) * 0.42, a: solo(i) }) },
  {
    at: (i, x, t) => {
      const swell = bell(x, 0.5 + 0.12 * (rand(i) - 0.5), 0.2);
      return { y: row(i) * 0.86 - swell * Math.abs(rough(x * 0.7, t * 0.5, i)) * 0.3, a: 0.92 };
    },
  },
  { at: (i, x, t) => ({ y: wave(x, t) * 0.3, a: solo(i) }), gap: 1 },
  {
    at: (i, x, t) => {
      const base = row(i) * 0.86 + rough(x, t * 0.3, i) * 0.008;
      if (i === 0) return { y: 0.12 - bell(x, 0.6, 0.032) * 0.86, a: 1 };
      return { y: base - bell(x, 0.18 + rand(i) * 0.7, 0.025) * 0.09 * rand(i + 9), a: 0.34 };
    },
  },
  {
    at: (i, x, t) => {
      const lane = (i % LANES) - (LANES - 1) / 2;
      const fan = smooth(0.08, 0.3, x) * (1 - smooth(GATE + 0.02, 0.86, x));
      return { y: (lane / (LANES / 2)) * 0.78 * fan + rough(x, t * 0.6, i % LANES) * 0.03 * fan, a: i < LANES ? 1 : 0 };
    },
    gate: 1,
  },
  { at: (i, x, t) => ({ y: Math.sin(TAU * (1.5 * x - 0.1 * t)) * 0.3, a: solo(i) }), reach: 0.62 },
];

/** Splits scroll position into the current beat and how far it has turned into the next. */
export function beatAt(pos: number) {
  const from = clamp(Math.floor(pos), 0, beats.length - 1);
  const turn = from === beats.length - 1 ? 0 : smooth(0.5, 1, pos - from);
  return { from, turn, active: turn > 0.5 ? from + 1 : from };
}

const STEPS = 220;

export function drawStory(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  pos: number,
  tone: Tone,
) {
  const { from, turn } = beatAt(pos);
  const a = states[from]!;
  const b = states[Math.min(from + 1, states.length - 1)]!;
  const mix = (key: "gap" | "gate") => lerp(a[key] ?? 0, b[key] ?? 0, turn);
  const gap = mix("gap");
  const gate = mix("gate");
  const reach = lerp(a.reach ?? 1, b.reach ?? 1, turn);

  const mid = h / 2;
  const amp = h * 0.46;
  const px = (x: number) => x * w;
  const py = (y: number) => mid + y * amp;

  // The change sweeps from left to right, the way a pen would make it.
  const at = (i: number, x: number): Point => {
    const m = smooth(0, 1, turn * 1.6 - x * 0.6);
    if (m <= 0) return a.at(i, x, t);
    const to = b.at(i, x, t);
    if (m >= 1) return to;
    const was = a.at(i, x, t);
    return { y: lerp(was.y, to.y, m), a: lerp(was.a, to.a, m) };
  };

  if (gate > 0.01) {
    const x = px(GATE);
    ctx.globalAlpha = gate;
    ctx.strokeStyle = tone.ink;
    ctx.lineWidth = 1.5;
    for (const side of [-4, 4]) {
      ctx.beginPath();
      ctx.moveTo(x + side, py(-0.95 * gate));
      ctx.lineTo(x + side, py(0.95 * gate));
      ctx.stroke();
    }
  }

  ctx.strokeStyle = tone.trace;
  ctx.fillStyle = tone.trace;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  const main = clamp(w / 520, 1.6, 2.6);

  for (let i = LINES - 1; i >= 0; i--) {
    // Alpha changes along a line only while sweeping, so sample it in blocks.
    ctx.lineWidth = i === 0 ? main : main * 0.55;
    const block = turn > 0 && turn < 1 ? 20 : STEPS;
    for (let s = 0; s < STEPS; s += block) {
      const alpha = at(i, (s + block / 2) / STEPS).a;
      if (alpha < 0.015 || s / STEPS > reach) continue;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      let down = false;
      for (let k = s; k <= Math.min(s + block, STEPS); k++) {
        const x = k / STEPS;
        if (x > reach) break;
        const lost = gap > 0.5 && x > 0.36 && x < 0.66;
        if (lost) {
          down = false;
          continue;
        }
        const y = py(at(i, x).y);
        if (down) ctx.lineTo(px(x), y);
        else ctx.moveTo(px(x), y);
        down = true;
      }
      ctx.stroke();
    }
  }

  // While offline the pen keeps recording, as dots that fill in when it reconnects.
  if (gap > 0.5) {
    ctx.globalAlpha = (gap - 0.5) * 2;
    for (let x = 0.37; x < 0.66; x += Math.max(0.012, 9 / w)) {
      ctx.beginPath();
      ctx.arc(px(x), py(at(0, x).y), main * 0.75, 0, TAU);
      ctx.fill();
    }
  }

  // Pull requests travelling along the lanes. About one in five is stopped and sent back.
  if (gate > 0.4) {
    for (let n = 0; n < 18; n++) {
      const run = (t * 0.09 + n / 18) % 1;
      const failed = rand(n + Math.floor(t * 0.09 + n / 18) * 31) < 0.2;
      let x = lerp(0.1, 0.98, run);
      if (failed && x > GATE - 0.012) x = 2 * (GATE - 0.012) - x;
      if (x < 0.1) continue;
      ctx.globalAlpha = (gate - 0.4) / 0.6;
      ctx.fillStyle = tone.ink;
      ctx.beginPath();
      ctx.arc(px(x), py(at(n % LANES, x).y), main * 1.5, 0, TAU);
      if (failed && lerp(0.1, 0.98, run) > GATE - 0.012) {
        ctx.fillStyle = tone.ground;
        ctx.fill();
        ctx.strokeStyle = tone.ink;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      } else ctx.fill();
    }
  }

  // The pen itself, once the line stops short of the edge.
  if (reach < 0.995) {
    const show = smooth(1, 0.8, reach);
    const y = py(at(0, reach).y);
    ctx.globalAlpha = show * 0.5;
    ctx.strokeStyle = tone.soft;
    ctx.lineWidth = 1.2;
    ctx.setLineDash([2, 9]);
    ctx.beginPath();
    ctx.moveTo(px(reach) + 16, y);
    ctx.lineTo(w, y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = show;
    ctx.fillStyle = tone.ink;
    ctx.beginPath();
    ctx.arc(px(reach), y, main * 2.4, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
