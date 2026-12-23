"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "./motion";

export type Frame = {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  /** Seconds since the drawing started. */
  t: number;
  /** Seconds since the last frame, capped so a background tab does not jump. */
  dt: number;
  moving: boolean;
};

/**
 * Runs a drawing on a canvas. It animates only while on screen and while motion
 * is on. Otherwise it paints one frame at `still` seconds and stops.
 */
export function useCanvas(draw: (frame: Frame) => void, still = 6) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const latest = useRef(draw);
  const repaint = useRef<() => void>(() => {});
  const motion = useMotion();

  useEffect(() => {
    latest.current = draw;
    repaint.current();
  });

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;

    let raf = 0;
    let t = 0;
    let last = 0;
    let visible = false;
    let w = 0;
    let h = 0;

    const paint = (dt: number) => {
      if (!w || !h) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      latest.current({ ctx, w, h, t: motion ? t : still, dt, moving: motion });
    };

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      t += dt;
      paint(dt);
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (motion && visible && !raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const size = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = Math.round(w * ratio);
      el.height = Math.round(h * ratio);
      paint(0);
    });
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      if (visible) start();
      else stop();
    });

    // While animating, the next frame picks up new props by itself.
    repaint.current = () => {
      if (!raf) paint(0);
    };
    size.observe(el);
    seen.observe(el);
    return () => {
      stop();
      size.disconnect();
      seen.disconnect();
      repaint.current = () => {};
    };
  }, [motion, still]);

  return canvas;
}
