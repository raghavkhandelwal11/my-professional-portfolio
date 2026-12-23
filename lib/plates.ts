import { bell, clamp, lerp, rand, rough, smooth, TAU } from "./maths";
import type { Tone } from "./palette";
import type { PlateName } from "./projects";

type Draw = (c: CanvasRenderingContext2D, w: number, h: number, t: number, tone: Tone) => void;

const line = (c: CanvasRenderingContext2D, n: number, f: (x: number) => [number, number], from = 0, to = 1) => {
  c.beginPath();
  for (let i = 0; i <= n; i++) {
    const [x, y] = f(lerp(from, to, i / n));
    if (i) c.lineTo(x, y);
    else c.moveTo(x, y);
  }
  c.stroke();
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number) => {
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fill();
};

/** 5,000 buyers, 50 units. The number of dots is real. */
const race: Draw = (c, w, h, t, tone) => {
  const loop = (t % 13) / 13;
  const rush = smooth(0.04, 0.6, loop);
  const fade = 1 - smooth(0.93, 1, loop);
  const gate = w * 0.62;
  c.globalAlpha = fade;
  c.fillStyle = tone.soft;
  const size = Math.max(1, w / 900);
  for (let i = 0; i < 4950; i++) {
    const a = rand(i);
    const b = rand(i + 5000);
    const start = Math.pow(a, 1.7) * w * 0.6;
    const pack = gate - 10 + Math.log(1 - a * 0.985) * w * 0.1;
    const pull = clamp(rush * 1.5 - rand(i + 9000) * 0.5);
    const y0 = b * h;
    const y1 = h / 2 + (b - 0.5) * h * lerp(0.34, 0.96, a);
    c.globalAlpha = fade * 0.62;
    c.fillRect(lerp(start, pack, pull) + rough(a, t * 0.2, i % 7) * 2, lerp(y0, y1, pull), size, size);
  }
  c.globalAlpha = fade;
  c.strokeStyle = tone.ink;
  c.lineWidth = 1.5;
  const slot = h * 0.05;
  for (const [y0, y1] of [[h * 0.06, h / 2 - slot], [h / 2 + slot, h * 0.94]] as const) {
    c.beginPath();
    c.moveTo(gate, y0);
    c.lineTo(gate, y1);
    c.stroke();
  }
  c.fillStyle = tone.trace;
  const cell = Math.min((w * 0.27) / 5, (h * 0.8) / 10);
  for (let i = 0; i < 50; i++) {
    const go = smooth(0.12 + (i / 50) * 0.55, 0.2 + (i / 50) * 0.55, loop);
    const x1 = w * 0.7 + (i % 5) * cell;
    const y1 = h / 2 + (Math.floor(i / 5) - 4.5) * cell;
    const x0 = gate - w * 0.12 * rand(i);
    const m = smooth(0, 1, go);
    c.globalAlpha = fade * clamp(go * 5);
    const y = lerp(h / 2, y1, smooth(0.35, 1, m));
    dot(c, lerp(x0, x1, m), y, clamp(cell * 0.24, 2, 6));
  }
};

/** Stacked traces, each hiding the ones behind it. */
const ridge: Draw = (c, w, h, t, tone) => {
  const rows = 20;
  c.lineWidth = 1.4;
  c.strokeStyle = tone.trace;
  c.fillStyle = tone.ground;
  for (let r = 0; r < rows; r++) {
    const base = lerp(h * 0.33, h * 0.92, r / (rows - 1));
    const centre = 0.5 + (rand(r + 3) - 0.5) * 0.22;
    c.beginPath();
    for (let k = 0; k <= 130; k++) {
      const x = k / 130;
      const lift = bell(x, centre, 0.17) * (0.35 + Math.abs(rough(x * 0.55, t * 0.35, r)) * 1.5);
      const y = base - lift * h * 0.15 + rough(x, t * 0.2, r) * 1.2;
      if (k) c.lineTo(lerp(w * 0.08, w * 0.92, x), y);
      else c.moveTo(w * 0.08, y);
    }
    c.fill();
    c.stroke();
  }
};

/** Scores race; only what clears the threshold becomes an answer. */
const rank: Draw = (c, w, h, t, tone) => {
  const n = 9;
  const loop = (t % 9) / 9;
  const round = Math.floor(t / 9);
  const winner = Math.floor(rand(round + 2) * n);
  const grow = smooth(0.02, 0.45, loop) * (1 - smooth(0.92, 1, loop));
  const cut = w * 0.68;
  const gap = (h * 0.8) / n;
  for (let i = 0; i < n; i++) {
    const score = i === winner ? 0.9 : 0.12 + rand(i + round * 17) * 0.42;
    const y = h * 0.1 + gap * (i + 0.5);
    const len = (w * 0.84 * score + rough(i, t * 0.6, i) * 6 * (1 - smooth(0.4, 0.5, loop))) * grow;
    const won = i === winner && w * 0.08 + len > cut;
    c.globalAlpha = won ? 1 : 0.55;
    c.fillStyle = won ? tone.trace : tone.soft;
    c.fillRect(w * 0.08, y - gap * (won ? 0.3 : 0.09), Math.max(len, 1), gap * (won ? 0.6 : 0.18));
  }
  c.globalAlpha = 1;
  c.strokeStyle = tone.ink;
  c.lineWidth = 1.3;
  c.setLineDash([5, 6]);
  c.beginPath();
  c.moveTo(cut, h * 0.06);
  c.lineTo(cut, h * 0.94);
  c.stroke();
  c.setLineDash([]);
};

/** Donor A cannot give to recipient A. Two such pairs can cross over. */
const swap: Draw = (c, w, h, t, tone) => {
  const m = smooth(0.25, 0.62, (t % 10) / 10) * (1 - smooth(0.94, 1, (t % 10) / 10));
  const left = w * 0.24;
  const right = w * 0.76;
  const ys = [h * 0.3, h * 0.7] as const;
  const r = Math.min(w, h) * 0.055;
  c.lineCap = "round";
  for (const k of [0, 1] as const) {
    const y0 = ys[k];
    const y1 = lerp(ys[k], ys[k === 0 ? 1 : 0], m);
    const linked = smooth(0.85, 1, m);
    c.strokeStyle = linked > 0.5 ? tone.trace : tone.soft;
    c.lineWidth = lerp(1.4, 3, linked);
    c.setLineDash(linked > 0.5 ? [] : [3, 8]);
    c.beginPath();
    c.moveTo(left + r, y0);
    c.bezierCurveTo(w * 0.45, y0, w * 0.55, y1, right - r, y1);
    c.stroke();
    c.setLineDash([]);
  }
  for (const k of [0, 1] as const) {
    c.fillStyle = k === 0 ? tone.ink : tone.ground;
    c.strokeStyle = tone.ink;
    c.lineWidth = 2;
    for (const x of [left, right]) {
      c.beginPath();
      c.arc(x, ys[k], r, 0, TAU);
      c.fill();
      c.stroke();
    }
  }
};

/** A delivery through a neighbourhood that is not quite a grid. */
const route: Draw = (c, w, h, t, tone) => {
  const cols = 7;
  const rows = 5;
  const at = (i: number, j: number): [number, number] => [
    w * 0.06 + (w * 0.88 * i) / (cols - 1) + (rand(i * 9 + j) - 0.5) * w * 0.07,
    h * 0.08 + (h * 0.84 * j) / (rows - 1) + (rand(i + j * 13 + 40) - 0.5) * h * 0.1,
  ];
  c.strokeStyle = tone.faint;
  c.lineWidth = Math.max(2, w / 130);
  c.lineCap = "round";
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++)
      for (const [di, dj] of [[1, 0], [0, 1]] as const) {
        if (i + di >= cols || j + dj >= rows || rand(i * 31 + j * 7 + di) < 0.1) continue;
        c.beginPath();
        c.moveTo(...at(i, j));
        c.lineTo(...at(i + di, j + dj));
        c.stroke();
      }
  const stops = ([[1, 3], [1, 2], [2, 2], [3, 2], [3, 1], [4, 1], [5, 1], [5, 2]] as const).map(([i, j]) => at(i, j));
  const loop = (t % 9) / 9;
  const gone = smooth(0.05, 0.72, loop) * (stops.length - 1);
  c.globalAlpha = 1 - smooth(0.93, 1, loop);
  c.strokeStyle = tone.trace;
  c.lineWidth = Math.max(2.5, w / 190);
  c.lineJoin = "round";
  c.beginPath();
  c.moveTo(...stops[0]!);
  let head = stops[0]!;
  for (let k = 1; k < stops.length; k++) {
    const m = clamp(gone - k + 1);
    if (m <= 0) break;
    head = [lerp(stops[k - 1]![0], stops[k]![0], m), lerp(stops[k - 1]![1], stops[k]![1], m)];
    c.lineTo(...head);
  }
  c.stroke();
  c.fillStyle = tone.ink;
  const s = Math.max(6, w / 60);
  const [sx, sy] = stops[0]!;
  c.fillRect(sx - s, sy - s, s * 2, s * 2);
  const [ex, ey] = stops[stops.length - 1]!;
  c.fillStyle = gone > stops.length - 1.02 ? tone.trace : tone.ground;
  c.strokeStyle = tone.ink;
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(ex - s, ey + s);
  c.lineTo(ex - s, ey - s * 0.2);
  c.lineTo(ex, ey - s * 1.2);
  c.lineTo(ex + s, ey - s * 0.2);
  c.lineTo(ex + s, ey + s);
  c.closePath();
  c.fill();
  c.stroke();
  c.fillStyle = tone.trace;
  dot(c, head[0], head[1], s * 0.62);
  c.globalAlpha = 1;
};

/** A spoken question on the left becomes bars on the right. */
const query: Draw = (c, w, h, t, tone) => {
  const m = smooth(0.2, 0.6, (t % 9) / 9) * (1 - smooth(0.92, 1, (t % 9) / 9));
  const n = 44;
  const bars = 7;
  const x0 = w * 0.09;
  const step = (w * 0.82) / n;
  const perBar = n / bars;
  c.lineCap = "butt";
  for (let i = 0; i < n; i++) {
    const x = i / n;
    const own = smooth(0, 1, m * 1.8 - x * 0.8);
    const voice = (0.12 + Math.abs(rough(x * 1.4, t * 1.6)) * 0.95) * bell(x, 0.5, 0.42) * h * 0.52;
    const b = Math.floor(i / perBar);
    const bar = (0.9 - b * 0.105 - rand(b) * 0.05) * h * 0.72;
    const inside = (i % perBar) / perBar;
    const height = lerp(voice, bar, own);
    const bottom = lerp(h / 2 + voice / 2, h * 0.87, own);
    const keep = inside > 0.78 ? 1 - own : 1;
    c.globalAlpha = keep;
    c.fillStyle = own > 0.5 ? tone.trace : tone.soft;
    c.fillRect(x0 + i * step, bottom - height, step * lerp(0.36, 1, own) + own, height);
  }
  c.globalAlpha = m;
  c.fillStyle = tone.ink;
  c.fillRect(x0, h * 0.87, w * 0.82, 1.5);
  c.globalAlpha = 1;
};

/** The evaluation curve of a game, over the board it was played on. */
const board: Draw = (c, w, h, t, tone) => {
  const size = Math.max(w, h) / 8;
  c.fillStyle = tone.faint;
  c.globalAlpha = 0.42;
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < Math.ceil(h / size); j++) if ((i + j) % 2) c.fillRect(i * size, j * size, size, size);
  c.globalAlpha = 1;
  const moves = 46;
  const score = (k: number) => {
    let v = 0;
    for (let i = 0; i <= k; i++) v = v * 0.93 + (rand(i * 3 + 7) - 0.47) * 0.36 + (i === 17 ? -0.62 : 0) + (i === 31 ? 0.95 : 0);
    return clamp(v, -0.92, 0.92);
  };
  const loop = (t % 12) / 12;
  const upto = Math.floor(lerp(2, moves, smooth(0.02, 0.8, loop)));
  c.globalAlpha = 1 - smooth(0.94, 1, loop);
  c.strokeStyle = tone.soft;
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(0, h / 2);
  c.lineTo(w, h / 2);
  c.stroke();
  c.strokeStyle = tone.trace;
  c.lineWidth = Math.max(2, w / 260);
  c.lineJoin = "round";
  c.beginPath();
  for (let k = 0; k <= upto; k++) {
    const x = w * 0.05 + (w * 0.9 * k) / moves;
    const y = h / 2 - score(k) * h * 0.42;
    if (k) {
      c.lineTo(x, h / 2 - score(k - 1) * h * 0.42);
      c.lineTo(x, y);
    } else c.moveTo(x, y);
  }
  c.stroke();
  c.fillStyle = tone.ink;
  for (const k of [17, 31])
    if (upto >= k) dot(c, w * 0.05 + (w * 0.9 * k) / moves, h / 2 - score(k) * h * 0.42, Math.max(4, w / 110));
  c.globalAlpha = 1;
};

/** Connection lost, still recording, back in step. */
const gap: Draw = (c, w, h, t, tone) => {
  const y = (x: number) => h / 2 + Math.sin(TAU * (3 * x - t * 0.16)) * h * 0.24;
  c.strokeStyle = tone.trace;
  c.lineWidth = Math.max(2, w / 240);
  c.lineJoin = "round";
  line(c, 80, (x) => [x * w, y(x)], 0, 0.32);
  line(c, 80, (x) => [x * w, y(x)], 0.7, 1);
  c.fillStyle = tone.trace;
  for (let x = 0.345; x < 0.69; x += 0.0215) dot(c, x * w, y(x), Math.max(2, w / 230));
  c.strokeStyle = tone.soft;
  c.lineWidth = 1;
  c.setLineDash([4, 6]);
  for (const x of [0.32, 0.7]) {
    c.beginPath();
    c.moveTo(x * w, h * 0.12);
    c.lineTo(x * w, h * 0.88);
    c.stroke();
  }
  c.setLineDash([]);
};

/** Eight strategies, one gate. */
const gate: Draw = (c, w, h, t, tone) => {
  const x1 = w * 0.6;
  c.lineWidth = 1.2;
  for (let s = 0; s < 8; s++) {
    const y0 = h * (0.12 + (s * 0.76) / 7);
    const path = (x: number): [number, number] => {
      const m = smooth(0.62, 0.95, x / 0.6);
      return [x * w, lerp(y0 + rough(x * 0.8, t * 0.25, s) * h * 0.04, h / 2 + (s - 3.5) * h * 0.022, m)];
    };
    c.strokeStyle = tone.faint;
    line(c, 60, path, 0, 0.6);
    for (let k = 0; k < 2; k++) {
      const phase = t * 0.1 + rand(s * 5 + k);
      const pass = rand(s * 11 + k * 3 + Math.floor(phase)) > 0.74;
      const run = (phase % 1) * 1.05;
      if (run < 0.6) {
        c.fillStyle = pass ? tone.trace : tone.soft;
        const [x, y] = path(run);
        dot(c, x, y, Math.max(3, w / 170));
      } else if (pass) {
        c.fillStyle = tone.trace;
        const x = lerp(0.6, 1, (run - 0.6) / 0.45);
        dot(c, x * w, h / 2 - smooth(0.6, 1, x) * h * 0.2 + rough(x, 0) * h * 0.05, Math.max(3.5, w / 140));
      }
    }
  }
  c.strokeStyle = tone.trace;
  c.lineWidth = Math.max(2, w / 260);
  line(c, 60, (x) => [x * w, h / 2 - smooth(0.6, 1, x) * h * 0.2 + rough(x, 0) * h * 0.05], 0.61, 1);
  c.strokeStyle = tone.ink;
  c.lineWidth = 1.5;
  for (const o of [-4, 4]) {
    c.beginPath();
    c.moveTo(x1 + o, h * 0.1);
    c.lineTo(x1 + o, h * 0.9);
    c.stroke();
  }
};

/** `still` is the most telling moment, used when motion is off. */
export const plates: Record<PlateName, { draw: Draw; still: number }> = {
  race: { draw: race, still: 11 },
  ridge: { draw: ridge, still: 4 },
  rank: { draw: rank, still: 6 },
  swap: { draw: swap, still: 8 },
  route: { draw: route, still: 7.5 },
  query: { draw: query, still: 7 },
  board: { draw: board, still: 10.8 },
  gap: { draw: gap, still: 3 },
  gate: { draw: gate, still: 5 },
};
