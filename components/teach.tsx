"use client";

import { useEffect, useRef, useState } from "react";
import { clamp, lerp, TAU } from "@/lib/maths";
import { useMotion } from "@/lib/motion";
import { AT, createNet, learn, presetLine, restart, run, SAMPLES, sampleX, SIZE, WEIGHTS, type Net, type Preset } from "@/lib/net";
import { scope } from "@/lib/palette";
import { useCanvas } from "@/lib/use-canvas";

const STEPS = 2400;
const PRESETS: [Preset, string][] = [["pulse", "Pulse"], ["wave", "Wave"], ["step", "Steps"]];

type Box = { left: number; right: number; mid: number; half: number };

/** Where the paper sits. The network takes the space before it, or above it on a phone. */
function layout(w: number, h: number) {
  const small = w < 620;
  const edge = clamp(w * 0.05, 20, 88);
  const plot: Box = small
    ? { left: edge, right: w - edge, mid: h * 0.73, half: h * 0.22 }
    : { left: w * 0.47, right: w - edge, mid: h / 2, half: h * 0.4 };
  return { small, edge, plot };
}

const heightAt = (box: Box, v: number) => box.mid - clamp(v, -1.15, 1.15) * box.half;

function note(miss: number, done: boolean) {
  if (!done) return "It compares its line with yours, nudges every weight a little, and tries again.";
  if (miss < 0.02) return "Learned. Now draw something with sharper corners, which it finds harder.";
  return "That’s a hard one for 24 neurons. It smooths over the corners it can’t reach.";
}

export function Teach() {
  const motion = useMotion();
  const [preset, setPreset] = useState<Preset | null>("pulse");
  const [version, setVersion] = useState(0);
  const [status, setStatus] = useState({ step: 0, miss: 1 });
  const state = useRef<{ net: Net; line: Float64Array; seed: number; head: number; told: number; last: number | null; undo?: () => void } | null>(null);
  const get = () => (state.current ??= { net: createNet(), line: presetLine("pulse"), seed: 0, head: 0.3, told: 0, last: null });

  const relearn = () => {
    restart(get().net);
    setVersion((v) => v + 1);
  };

  // With motion off, it learns quietly and shows only the result.
  useEffect(() => {
    if (motion) return;
    let timer = 0;
    const work = () => {
      const { net, line, last } = get();
      if (last !== null) return;
      for (let i = 0; i < 100 && net.step < STEPS; i++) learn(net, line);
      if (net.step < STEPS) timer = window.setTimeout(work, 0);
      else setStatus({ step: net.step, miss: net.miss });
    };
    timer = window.setTimeout(work, 300);
    return () => clearTimeout(timer);
  }, [motion, version]);

  const canvas = useCanvas(({ ctx, w, h, t, dt, moving }) => {
    const s = get();
    const { net, line } = s;
    const { small, edge, plot } = layout(w, h);

    if (moving) {
      s.head = (s.head + dt * 0.11) % 1;
      if (net.step < STEPS) {
        // Slow at first, so the early guesses can be seen.
        const rounds = net.step < 90 ? 1 : 7;
        for (let i = 0; i < rounds; i++) learn(net, line);
        if (t - s.told > 0.2 || net.step >= STEPS) {
          s.told = t;
          setStatus({ step: net.step, miss: net.miss });
        }
      }
    }

    const span = plot.right - plot.left;
    const toX = (v: number) => plot.left + ((v + 1) / 2) * span;

    // Your line.
    ctx.strokeStyle = scope.soft;
    ctx.lineWidth = 1.25;
    ctx.setLineDash([2, 6]);
    ctx.lineCap = "round";
    ctx.beginPath();
    for (let i = 0; i < SAMPLES; i++) ctx.lineTo(toX(sampleX(i)), heightAt(plot, line[i]!));
    ctx.stroke();
    ctx.setLineDash([]);

    // Its line.
    ctx.strokeStyle = scope.trace;
    ctx.lineWidth = clamp(w / 460, 2, 3);
    ctx.lineJoin = "round";
    ctx.beginPath();
    for (let px = 0; px <= span; px += 3) ctx.lineTo(plot.left + px, heightAt(plot, run(net, (px / span) * 2 - 1)));
    ctx.stroke();

    // The network, lit by whatever it is drawing right now.
    const x = s.head * 2 - 1;
    const y = run(net, x);
    const penX = toX(x);
    const penY = heightAt(plot, y);
    const top = small ? h * 0.035 : plot.mid - plot.half;
    const bottom = small ? h * 0.4 : plot.mid + plot.half;
    const from = edge + 6;
    const to = small ? w - edge - 6 : w * 0.39;
    const col = (i: number) => lerp(from, to, i / 3);
    const row = (i: number) => lerp(top, bottom, (i + 0.5) / SIZE);
    const centre = (top + bottom) / 2;
    const outY = small ? centre : penY;

    const link = (x0: number, y0: number, x1: number, y1: number, strength: number) => {
      const alpha = 0.05 + 0.75 * clamp(Math.abs(strength) / 1.6);
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 0.6 + alpha;
      const bend = (x1 - x0) * 0.45;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.bezierCurveTo(x0 + bend, y0, x1 - bend, y1, x1, y1);
      ctx.stroke();
    };
    for (let i = 0; i < SIZE; i++) {
      link(col(0), centre, col(1), row(i), net.a1[i]! * 0.7);
      for (let j = 0; j < SIZE; j++) link(col(1), row(i), col(2), row(j), net.p[AT.w2 + j * SIZE + i]! * net.a1[i]!);
      link(col(2), row(i), col(3), outY, net.p[AT.w3 + i]! * net.a2[i]! * 1.5);
    }

    const dot = (cx: number, cy: number, level: number, r = 3.2) => {
      ctx.globalAlpha = 1;
      ctx.fillStyle = scope.ground;
      ctx.beginPath();
      ctx.arc(cx, cy, r + 1.5, 0, TAU);
      ctx.fill();
      ctx.globalAlpha = 0.25 + 0.75 * clamp(Math.abs(level));
      ctx.fillStyle = scope.ink;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, TAU);
      ctx.fill();
    };
    for (let i = 0; i < SIZE; i++) {
      dot(col(1), row(i), net.a1[i]!);
      dot(col(2), row(i), net.a2[i]!);
    }

    // The arm from its last neuron to the pen.
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = scope.ink;
    ctx.lineWidth = 1;
    ctx.beginPath();
    if (small) {
      ctx.moveTo(col(3), outY);
      ctx.bezierCurveTo(col(3), plot.mid - plot.half, penX, bottom, penX, penY);
    } else {
      ctx.moveTo(col(3), outY);
      ctx.lineTo(penX, penY);
    }
    ctx.stroke();
    dot(col(0), centre, 1);
    dot(col(3), outY, 1);
    dot(penX, penY, 1, 5);
    ctx.globalAlpha = 1;
  });

  const draw = (e: React.PointerEvent<HTMLCanvasElement>, first = false) => {
    const s = get();
    if (!first && s.last === null) return;
    const r = e.currentTarget.getBoundingClientRect();
    const { plot } = layout(r.width, r.height);
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    if (first) {
      const reach = 24;
      if (px < plot.left - reach || px > plot.right + reach || Math.abs(py - plot.mid) > plot.half + reach) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      const before = s.line.slice();
      s.undo = () => {
        s.line = before;
        setPreset(preset);
      };
      setPreset(null);
    }
    const at = Math.round(clamp((px - plot.left) / (plot.right - plot.left)) * (SAMPLES - 1));
    const v = clamp((plot.mid - py) / plot.half, -1, 1);
    // A quick hand skips samples, so join them up.
    const last = s.last ?? at;
    const start = s.line[last]!;
    const count = Math.abs(at - last);
    for (let i = 1; i <= count; i++) s.line[last + Math.sign(at - last) * i] = lerp(start, v, i / count);
    s.line[at] = v;
    s.last = at;
    relearn();
  };
  /** A finger that turns out to be scrolling the page cancels, and the line goes back as it was. */
  const lift = (cancelled = false) => {
    const s = get();
    if (s.last === null) return;
    if (cancelled) s.undo?.();
    s.last = null;
    relearn();
  };

  const done = status.step >= STEPS;
  return (
    <section className="teach" id="teach" data-tone="dark" aria-labelledby="teach-title">
      <div className="wrap bench-head">
        <h2 id="teach-title">Now teach it a line</h2>
        <p>
          This is a real neural network, small enough to see whole: 24 neurons and {WEIGHTS} weights, learning in your
          browser. Draw over the curve with a mouse or finger, and watch it work out how to draw yours.
        </p>
      </div>
      <div className="bench-view">
        <canvas
          ref={canvas}
          className="fill"
          role="img"
          aria-label="A small neural network. Its wires brighten as signals pass, and its output moves a pen that learns to follow a dotted line."
          onPointerDown={(e) => e.button === 0 && draw(e, true)}
          onPointerMove={(e) => draw(e)}
          onPointerUp={() => lift()}
          onPointerCancel={() => lift(true)}
        />
      </div>
      <div className="wrap bench-controls">
        <fieldset>
          <legend>Line to learn</legend>
          {PRESETS.map(([id, label]) => (
            <label key={id}>
              <input
                type="radio"
                name="line"
                value={id}
                checked={preset === id}
                onChange={() => {
                  setPreset(id);
                  get().line = presetLine(id);
                  relearn();
                }}
              />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
        <div className="teach-state">
          <button
            type="button"
            className="plain"
            onClick={() => {
              const s = get();
              s.net = createNet(++s.seed);
              relearn();
            }}
          >
            Make it forget
          </button>
          <span>{done ? "Settled" : "Learning"}, off by {(status.miss * 100).toFixed(1)}%</span>
        </div>
        <p className="bench-note" aria-live="polite">{note(status.miss, done)}</p>
      </div>
    </section>
  );
}
