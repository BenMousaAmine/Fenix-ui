"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { readPalette, useCanvasLoop } from "@/registry/fenix-ui/hooks/use-canvas-loop";

type DotRevealProps = {
  children?: ReactNode;
  colors?: ReadonlyArray<string>;
  gap?: number;
  className?: string;
};

function DotReveal({ children, colors = ["var(--fenix-cyan-9)", "var(--primary)", "var(--fenix-purple-9)"], gap = 9, className }: DotRevealProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const palette = useRef<HTMLDivElement>(null);
  const reveal = useRef({ x: 0, y: 0, radius: 0, active: false, colors: [] as Array<string>, seeds: new Float32Array(0), columns: 0 });

  useCanvasLoop(canvas, ({ context, width, height, time, delta, still, resized }) => {
    const state = reveal.current;
    if (resized) {
      state.colors = readPalette(palette.current);
      state.columns = Math.ceil(width / gap);
      state.seeds = Float32Array.from({ length: state.columns * Math.ceil(height / gap) }, () => Math.random());
    }
    const reach = Math.hypot(width, height);
    state.radius = still ? (state.active ? reach : 0) : Math.max(0, Math.min(reach, state.radius + (state.active ? 1.1 : -1.6) * delta));
    context.clearRect(0, 0, width, height);
    if (state.radius <= 0) return;
    for (let index = 0; index < state.seeds.length; index += 1) {
      const x = (index % state.columns) * gap + gap / 2;
      const y = Math.floor(index / state.columns) * gap + gap / 2;
      const distance = Math.hypot(x - state.x, y - state.y);
      if (distance > state.radius) continue;
      const seed = state.seeds[index] ?? 0;
      const edge = Math.max(0, 1 - (state.radius - distance) / 80);
      const flicker = still ? 0.7 : 0.45 + 0.55 * Math.abs(Math.sin(time / 500 + seed * 40));
      context.globalAlpha = Math.min(1, flicker * (0.5 + edge));
      context.fillStyle = state.colors[Math.floor(seed * state.colors.length)] ?? "#6b8cff";
      context.fillRect(x - 1.5, y - 1.5, 3, 3);
    }
    context.globalAlpha = 1;
  });

  return (
    <div
      data-slot="dot-reveal"
      className={cn("group/reveal relative isolate overflow-hidden", className)}
      onPointerEnter={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        reveal.current.x = event.clientX - rect.left;
        reveal.current.y = event.clientY - rect.top;
        reveal.current.active = true;
      }}
      onPointerLeave={() => {
        reveal.current.active = false;
      }}
      onFocus={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        reveal.current.x = rect.width / 2;
        reveal.current.y = rect.height / 2;
        reveal.current.active = true;
      }}
      onBlur={() => {
        reveal.current.active = false;
      }}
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

export { DotReveal };
