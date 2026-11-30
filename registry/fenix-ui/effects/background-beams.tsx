"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { readPalette, useCanvasLoop } from "@/registry/fenix-ui/hooks/use-canvas-loop";

type Beam = { x: number; y: number; speed: number; length: number; color: number };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; color: number };

type BackgroundBeamsProps = {
  count?: number;
  colors?: ReadonlyArray<string>;
  className?: string;
};

function BackgroundBeams({ count = 9, colors = ["var(--primary)", "var(--fenix-pink-9)", "var(--fenix-purple-9)"], className }: BackgroundBeamsProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const palette = useRef<HTMLDivElement>(null);
  const state = useRef<{ beams: Array<Beam>; sparks: Array<Spark>; colors: Array<string>; tick: number }>({ beams: [], sparks: [], colors: [], tick: 0 });

  useCanvasLoop(canvas, ({ context, width, height, delta, still, resized }) => {
    const current = state.current;
    if (resized || current.tick++ % 60 === 0) current.colors = readPalette(palette.current);
    if (resized || current.beams.length !== count) {
      current.beams = Array.from({ length: count }, (_, index) => ({
        x: ((index + 0.5) / count) * width + (Math.random() - 0.5) * (width / count) * 0.6,
        y: still ? height * (0.25 + Math.random() * 0.5) : -Math.random() * height,
        speed: 0.12 + Math.random() * 0.22,
        length: 60 + Math.random() * 80,
        color: index % Math.max(1, colors.length),
      }));
    }
    context.clearRect(0, 0, width, height);
    for (const beam of current.beams) {
      if (!still) beam.y += beam.speed * delta;
      if (beam.y - beam.length > height) beam.y = -Math.random() * height * 0.5;
      if (!still && beam.y >= height && beam.y - beam.speed * delta < height) {
        for (let index = 0; index < 14; index += 1) {
          const angle = Math.PI + Math.random() * Math.PI;
          const force = 0.05 + Math.random() * 0.18;
          current.sparks.push({ x: beam.x, y: height - 2, vx: Math.cos(angle) * force, vy: Math.sin(angle) * force, life: 1, color: beam.color });
        }
      }
      const color = current.colors[beam.color] ?? "#6b8cff";
      const gradient = context.createLinearGradient(beam.x, beam.y - beam.length, beam.x, beam.y);
      gradient.addColorStop(0, "transparent");
      gradient.addColorStop(1, color);
      context.strokeStyle = gradient;
      context.lineWidth = 1.5;
      context.beginPath();
      context.moveTo(beam.x, Math.max(0, beam.y - beam.length));
      context.lineTo(beam.x, Math.min(height, beam.y));
      context.stroke();
    }
    current.sparks = current.sparks.filter((spark) => {
      spark.x += spark.vx * delta;
      spark.y += spark.vy * delta;
      spark.vy += 0.0006 * delta;
      spark.life -= delta / 700;
      if (spark.life <= 0) return false;
      context.globalAlpha = spark.life;
      context.fillStyle = current.colors[spark.color] ?? "#6b8cff";
      context.fillRect(spark.x, spark.y, 2, 2);
      return true;
    });
    context.globalAlpha = 1;
  });

  return (
    <>
      <div ref={palette} aria-hidden="true" className="hidden">
        {colors.map((color) => (
          <span key={color} style={{ color }} />
        ))}
      </div>
      <canvas ref={canvas} aria-hidden="true" data-slot="background-beams" className={cn("pointer-events-none absolute inset-0 -z-10 size-full", className)} />
    </>
  );
}

export { BackgroundBeams };
