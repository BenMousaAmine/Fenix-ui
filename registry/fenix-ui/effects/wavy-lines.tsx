"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { readPalette, useCanvasLoop } from "@/registry/fenix-ui/hooks/use-canvas-loop";

type WavyLinesProps = {
  colors?: ReadonlyArray<string>;
  amplitude?: number;
  speed?: number;
  blur?: number;
  className?: string;
};

function WavyLines({ colors = ["var(--primary)", "var(--fenix-cyan-9)", "var(--fenix-purple-9)", "var(--fenix-pink-9)", "var(--fenix-teal-9)"], amplitude = 60, speed = 1, blur = 6, className }: WavyLinesProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const palette = useRef<HTMLDivElement>(null);
  const resolved = useRef<Array<string>>([]);
  const tick = useRef(0);

  useCanvasLoop(canvas, ({ context, width, height, time, resized }) => {
    if (resized || tick.current++ % 60 === 0) resolved.current = readPalette(palette.current);
    context.clearRect(0, 0, width, height);
    context.lineWidth = 34;
    context.lineCap = "round";
    context.filter = `blur(${blur}px)`;
    context.globalAlpha = 0.55;
    const t = (time / 1000) * speed;
    resolved.current.forEach((color, index) => {
      context.strokeStyle = color;
      context.beginPath();
      for (let x = -40; x <= width + 40; x += 8) {
        const y =
          height / 2 +
          Math.sin(x * 0.004 + t * 0.6 + index * 1.3) * amplitude +
          Math.sin(x * 0.011 - t * 0.9 + index * 0.7) * amplitude * 0.35 +
          (index - (resolved.current.length - 1) / 2) * 18;
        if (x === -40) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.stroke();
    });
    context.filter = "none";
    context.globalAlpha = 1;
  });

  return (
    <>
      <div ref={palette} aria-hidden="true" className="hidden">
        {colors.map((color) => (
          <span key={color} style={{ color }} />
        ))}
      </div>
      <canvas ref={canvas} aria-hidden="true" data-slot="wavy-lines" className={cn("pointer-events-none absolute inset-0 -z-10 size-full", className)} />
    </>
  );
}

export { WavyLines };
