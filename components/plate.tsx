"use client";

import { scope, paper } from "@/lib/palette";
import { plates } from "@/lib/plates";
import type { PlateName } from "@/lib/projects";
import { useCanvas } from "@/lib/use-canvas";

export function Plate({ name, text, dark = false }: { name: PlateName; text: string; dark?: boolean }) {
  const { draw, still } = plates[name];
  const tone = dark ? scope : paper;
  const canvas = useCanvas(({ ctx, w, h, t }) => draw(ctx, w, h, t, tone), still);
  return <canvas ref={canvas} className="fill" role="img" aria-label={`Drawing: ${text}`} />;
}
