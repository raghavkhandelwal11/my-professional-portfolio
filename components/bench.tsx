"use client";

import { useRef, useState } from "react";
import { clamp, TAU } from "@/lib/maths";
import { paper } from "@/lib/palette";
import { useCanvas } from "@/lib/use-canvas";

type Shape = "square" | "saw" | "triangle";
type Term = { k: number; size: number };

/** The first n circles whose sum approaches each wave. */
function terms(shape: Shape, n: number): Term[] {
  return Array.from({ length: n }, (_, i) => {
    if (shape === "saw") return { k: i + 1, size: ((i % 2 ? -1 : 1) * 2) / (Math.PI * (i + 1)) };
    const k = 2 * i + 1;
    if (shape === "square") return { k, size: 4 / (Math.PI * k) };
    return { k, size: ((i % 2 ? -1 : 1) * 8) / (Math.PI * k) ** 2 };
  });
}

function ideal(shape: Shape, a: number) {
  const p = (((a / TAU) % 1) + 1) % 1;
  if (shape === "square") return p < 0.5 ? 1 : -1;
  if (shape === "saw") return p < 0.5 ? 2 * p : 2 * p - 2;
  return p < 0.25 ? 4 * p : p < 0.75 ? 2 - 4 * p : 4 * p - 4;
}

function note(shape: Shape, n: number) {
  if (n === 1) return "One circle draws one pure tone. Add a few more.";
  if (shape === "triangle") return n < 5 ? "Triangles come together fast. The corners are gentle." : "Already hard to tell from the real thing. Now try the square.";
  if (n < 6) return "Corners are expensive. Every circle you add sharpens them a little.";
  if (n < 14) return "Nearly there. Look closely at the edge of each jump.";
  return "See the little horns at each jump? They overshoot by about 9%, however many circles you add. It’s called the Gibbs phenomenon.";
}

export function Bench() {
  const [shape, setShape] = useState<Shape>("square");
  const [count, setCount] = useState(3);
  const phase = useRef(0.9);

  const canvas = useCanvas(({ ctx, w, h, dt, moving }) => {
    if (moving) phase.current += dt * 1.15;
    const a = phase.current;
    const list = terms(shape, count);
    const small = w < 620;
    const r = Math.min(h * 0.27, w * (small ? 0.125 : 0.15));
    const cx = small ? w * 0.235 : w * 0.21;
    const cy = h / 2;
    const x0 = small ? w * 0.46 : w * 0.43;
    const speed = small ? 34 : 62;
    const span = w - x0;

    // The wave being aimed for.
    ctx.strokeStyle = paper.soft;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 5]);
    ctx.beginPath();
    for (let x = 0; x <= span; x += 1.5) {
      const y = cy - ideal(shape, a - x / speed) * r;
      if (x) ctx.lineTo(x0 + x, y);
      else ctx.moveTo(x0, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    // The circles, each riding on the last.
    let x = cx;
    let y = cy;
    for (const { k, size } of list) {
      ctx.strokeStyle = paper.ink;
      ctx.globalAlpha = 0.34;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x, y, Math.abs(size) * r, 0, TAU);
      ctx.stroke();
      const nx = x + Math.cos(k * a) * size * r;
      const ny = y - Math.sin(k * a) * size * r;
      ctx.globalAlpha = 0.9;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(nx, ny);
      ctx.stroke();
      x = nx;
      y = ny;
    }

    // The arm that carries the height across to the paper.
    ctx.globalAlpha = 0.6;
    ctx.strokeStyle = paper.trace;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x0, y);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.lineWidth = clamp(w / 420, 2, 3);
    ctx.lineJoin = "round";
    ctx.beginPath();
    for (let d = 0; d <= span; d += 1) {
      let v = 0;
      for (const { k, size } of list) v += Math.sin(k * (a - d / speed)) * size;
      if (d) ctx.lineTo(x0 + d, cy - v * r);
      else ctx.moveTo(x0, cy - v * r);
    }
    ctx.stroke();
    ctx.fillStyle = paper.ink;
    ctx.beginPath();
    ctx.arc(x0, y, 5, 0, TAU);
    ctx.fill();
  });

  return (
    <section className="bench chart" id="lab" aria-labelledby="lab-title">
      <div className="wrap bench-head">
        <h2 id="lab-title">Try one yourself</h2>
        <p>
          Explaining an idea is good. Letting someone move it with their own hand is better. I made this small
          experiment for this page: spinning circles, added together, can draw almost any wave.
        </p>
      </div>
      <div className="bench-view">
        <canvas
          ref={canvas}
          className="fill"
          role="img"
          aria-label={`${count} rotating ${count === 1 ? "circle" : "circles"} drawing an approximate ${shape} wave`}
        />
      </div>
      <div className="wrap bench-controls">
        <fieldset>
          <legend>Wave to aim for</legend>
          {(["square", "saw", "triangle"] as const).map((s) => (
            <label key={s}>
              <input type="radio" name="shape" value={s} checked={shape === s} onChange={() => setShape(s)} />
              <span>{s === "saw" ? "Sawtooth" : s[0]!.toUpperCase() + s.slice(1)}</span>
            </label>
          ))}
        </fieldset>
        <div className="slider">
          <label htmlFor="circles">Circles</label>
          <input id="circles" type="range" min={1} max={30} value={count} onChange={(e) => setCount(Number(e.target.value))} />
          <output htmlFor="circles">{count}</output>
        </div>
        <p className="bench-note" aria-live="polite">{note(shape, count)}</p>
      </div>
    </section>
  );
}
