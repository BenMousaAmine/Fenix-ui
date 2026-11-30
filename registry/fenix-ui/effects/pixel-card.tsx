"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { readPalette, useCanvasLoop } from "@/registry/fenix-ui/hooks/use-canvas-loop";

type Pixel = { x: number; y: number; color: number; delay: number; value: number; speed: number };

type PixelCardProps = {
  children?: ReactNode;
  colors?: ReadonlyArray<string>;
  gap?: number;
  className?: string;
};

function PixelCard({ children, colors = ["var(--fenix-blue-7)", "var(--fenix-cyan-7)", "var(--fenix-purple-7)"], gap = 6, className }: PixelCardProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const palette = useRef<HTMLDivElement>(null);
  const state = useRef({ pixels: [] as Array<Pixel>, colors: [] as Array<string>, active: false, since: 0 });

  useCanvasLoop(canvas, ({ context, width, height, time, delta, still, resized }) => {
    const current = state.current;
    if (resized) {
      current.colors = readPalette(palette.current);
      const cx = width / 2;
      const cy = height / 2;
      current.pixels = [];
      for (let x = 0; x < width; x += gap) {
        for (let y = 0; y < height; y += gap) {
          current.pixels.push({ x, y, color: Math.floor(Math.random() * Math.max(1, current.colors.length)), delay: Math.hypot(x - cx, y - cy) * 1.6, value: 0, speed: 0.002 + Math.random() * 0.004 });
        }
      }
    }
    if (current.active && current.since < 0) current.since = time;
    const elapsed = still ? Infinity : time - current.since;
    context.clearRect(0, 0, width, height);
    for (const pixel of current.pixels) {
      const target = current.active ? (elapsed > pixel.delay ? 0.25 + 0.75 * Math.abs(Math.sin(time * pixel.speed)) : 0) : 0;
      pixel.value = still ? target : pixel.value + (target - pixel.value) * Math.min(1, delta * 0.012);
      if (pixel.value < 0.02) continue;
      const size = 2 * pixel.value;
      context.globalAlpha = pixel.value;
      context.fillStyle = current.colors[pixel.color] ?? "#6b8cff";
      context.fillRect(pixel.x + (2 - size) / 2, pixel.y + (2 - size) / 2, size, size);
    }
    context.globalAlpha = 1;
  });

  const activate = (active: boolean) => {
    state.current.active = active;
    state.current.since = -1;
  };

  return (
    <div
      data-slot="pixel-card"
      className={cn("group/pixel relative isolate overflow-hidden rounded-3xl border border-border bg-card", className)}
      onPointerEnter={() => activate(true)}
      onPointerLeave={() => activate(false)}
      onFocus={() => activate(true)}
      onBlur={() => activate(false)}
    >
      <div ref={palette} aria-hidden="true" className="hidden">
        {colors.map((color) => (
          <span key={color} style={{ color }} />
        ))}
      </div>
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full" />
      {children}
    </div>
  );
}

export { PixelCard };
