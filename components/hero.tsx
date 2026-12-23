"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { bell, clamp, lerp, rough, smooth } from "@/lib/maths";
import { paper } from "@/lib/palette";
import { site } from "@/lib/site";
import { useCanvas } from "@/lib/use-canvas";

const N = 260;
const STEP = 1 / 120;

/**
 * The hero line is a real string: a one-dimensional wave equation with a little
 * friction. Moving the pointer plucks it, and the letters of the name widen as
 * the wave passes underneath them.
 */
export function Hero() {
  const letters = useRef<(HTMLSpanElement | null)[]>([]);
  const now = useRef(new Float32Array(N));
  const before = useRef(new Float32Array(N));
  const spare = useRef(new Float32Array(N));
  const rest = useRef(0);
  const nextPluck = useRef(1.6);
  const [first, second] = site.name.split(" ") as [string, string];
  const split = first.length;

  const pluck = (x: number, force: number) => {
    // Moving both frames shifts the string without also throwing it.
    for (let i = 1; i < N - 1; i++) {
      const push = force * bell(i / N, x, 0.035);
      now.current[i]! += push;
      before.current[i]! += push;
    }
  };

  const canvas = useCanvas(({ ctx, w, h, t, dt, moving }) => {
    if (moving) {
      if (t > nextPluck.current) {
        pluck(0.12 + Math.random() * 0.76, (Math.random() > 0.5 ? 1 : -1) * (0.7 + Math.random() * 0.3));
        nextPluck.current = t + 2.6 + Math.random() * 2.4;
      }
      rest.current += dt;
      while (rest.current >= STEP) {
        rest.current -= STEP;
        const a = now.current;
        const b = before.current;
        const c = spare.current;
        for (let i = 1; i < N - 1; i++)
          c[i] = a[i]! + (a[i]! - b[i]!) * 0.993 + 0.5 * (a[i + 1]! - 2 * a[i]! + a[i - 1]!);
        before.current = a;
        now.current = c;
        spare.current = b;
      }
    }
    const y = (x: number) => {
      const f = x * (N - 1);
      const i = Math.min(Math.floor(f), N - 2);
      const string = moving ? lerp(now.current[i]!, now.current[i + 1]!, f - i) : bell(x, 0.63, 0.05) * 0.8 - bell(x, 0.52, 0.04) * 0.42 - bell(x, 0.74, 0.04) * 0.42;
      return clamp(string + rough(x * 0.6, t * 0.4) * 0.05, -1, 1);
    };

    const mid = h * 0.5;
    const amp = h * 0.47;
    const drawn = moving ? smooth(0.1, 1.7, t) : 1;
    ctx.strokeStyle = paper.trace;
    ctx.lineWidth = clamp(w / 480, 2, 3.2);
    ctx.lineJoin = "round";
    ctx.beginPath();
    const last = Math.round(480 * drawn);
    for (let i = 0; i <= last; i++) {
      const x = i / 480;
      if (i) ctx.lineTo(x * w, mid - y(x) * amp);
      else ctx.moveTo(0, mid - y(0) * amp);
    }
    ctx.stroke();
    if (drawn < 1) {
      ctx.fillStyle = paper.ink;
      ctx.beginPath();
      ctx.arc(drawn * w, mid - y(drawn) * amp, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Letters share a fixed width per word: when one swells, the others give way.
    const box = canvas.current!.getBoundingClientRect();
    for (const word of [letters.current.slice(0, split), letters.current.slice(split)]) {
      const swell = word.map((el) => {
        const at = el!.getBoundingClientRect();
        return Math.min(Math.abs(y(clamp((at.left + at.width / 2 - box.left) / w, 0, 1))) * 1.5, 1);
      });
      const mean = swell.reduce((a, b) => a + b, 0) / swell.length;
      word.forEach((el, i) => {
        el!.style.fontVariationSettings = `"wdth" ${clamp(92 + (swell[i]! - mean) * 62, 62, 125).toFixed(1)}`;
      });
    }
  });

  useEffect(() => {
    const el = canvas.current?.closest("section");
    if (!el) return;
    let lastY = 0;
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const dy = clamp((lastY - e.clientY) / 110, -0.4, 0.4);
      lastY = e.clientY;
      pluck((e.clientX - box.left) / box.width, dy);
    };
    const enter = (e: PointerEvent) => {
      lastY = e.clientY;
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", move);
    return () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", move);
    };
  }, [canvas]);

  const spell = (word: string, offset: number) => (
    <span className="word">
      {[...word].map((ch, i) => {
        const at = offset + i;
        return (
          <span key={at} ref={(el) => { letters.current[at] = el; }}>
            {ch}
          </span>
        );
      })}
    </span>
  );

  return (
    <section className="hero chart" id="top">
      <h1>
        <span className="sr">{site.name}</span>
        <span className="name" aria-hidden="true">
          {spell(first, 0)}
          {spell(second, split)}
        </span>
      </h1>
      <div className="string" aria-hidden="true">
        <canvas ref={canvas} className="fill" />
      </div>
      <div className="hero-foot">
        <p className="lead">
          Software engineer. For nearly four years I’ve turned hard ideas into things people can touch, like the lab
          simulations at IIT Bombay that over a million learners have used.
        </p>
        <div className="hero-side">
          <p>
            Frontend at heart, comfortable across the stack, and serious about building with AI agents. Open to roles in
            all three, remote or relocating.
          </p>
          <p className="actions">
            <Link className="button" href="#work">See the work</Link>
            <Link className="plain" href="#contact">Get my resume</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
