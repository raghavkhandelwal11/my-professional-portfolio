"use client";

import { useEffect, useRef, useState } from "react";
import { clamp } from "@/lib/maths";
import { scope } from "@/lib/palette";
import { beatAt, beats, drawStory } from "@/lib/story";
import { useCanvas } from "@/lib/use-canvas";

function Still({ at }: { at: number }) {
  const canvas = useCanvas(({ ctx, w, h }) => drawStory(ctx, w, h, 5, at, scope));
  return <canvas ref={canvas} className="fill" />;
}

/** Scrolling moves the pen. With motion off, every beat is a still figure instead. */
export function Story() {
  const track = useRef<HTMLDivElement>(null);
  const target = useRef(0);
  const pos = useRef(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const read = () => {
      const el = track.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const range = box.height - window.innerHeight;
      target.current = clamp(-box.top / Math.max(range, 1)) * (beats.length - 0.5);
      setActive(beatAt(target.current).active);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  const canvas = useCanvas(({ ctx, w, h, t, dt }) => {
    pos.current += (target.current - pos.current) * Math.min(1, dt * 9);
    drawStory(ctx, w, h, t, pos.current, scope);
  });

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const range = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (range * (i + 0.2)) / (beats.length - 0.5), behavior: "smooth" });
  };

  return (
    <section className="story" id="story" data-tone="dark" aria-labelledby="story-title">
      <h2 id="story-title" className="sr">The story so far</h2>
      <div className="track" ref={track}>
        <div className="stage">
          <div className="scope" aria-hidden="true">
            <canvas ref={canvas} className="fill" />
          </div>
          <ol className="beats">
            {beats.map((b, i) => (
              <li key={b.id} data-active={i === active || undefined}>
                <div className="figure" aria-hidden="true"><Still at={i} /></div>
                <div>
                  <p className="when">{b.when}</p>
                  <h3>{b.title}</h3>
                  <p>{b.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <nav className="ticks" aria-label="Parts of the story">
            {beats.map((b, i) => (
              <button key={b.id} type="button" onClick={() => go(i)} aria-current={i === active ? "step" : undefined}>
                {b.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
