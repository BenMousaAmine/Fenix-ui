"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { useCanvasLoop } from "@/registry/fenix-ui/hooks/use-canvas-loop";

type FlickeringGridProps = {
  square?: number;
  gap?: number;
  chance?: number;
  maxOpacity?: number;
  className?: string;
};

function FlickeringGrid({ square = 4, gap = 6, chance = 0.25, maxOpacity = 0.35, className }: FlickeringGridProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const cells = useRef<Float32Array>(new Float32Array(0));
  const columns = useRef(0);

  useCanvasLoop(canvas, ({ context, width, height, delta, resized }) => {
    const step = square + gap;
    if (resized) {
      columns.current = Math.ceil(width / step);
      const rows = Math.ceil(height / step);
      cells.current = Float32Array.from({ length: columns.current * rows }, () => Math.random() * maxOpacity);
    }
    const list = cells.current;
    const flips = chance * (delta / 16);
    for (let index = 0; index < list.length; index += 1) {
      if (Math.random() < flips * 0.06) list[index] = Math.random() * maxOpacity;
    }
    context.clearRect(0, 0, width, height);
    context.fillStyle = getComputedStyle(context.canvas).color;
    for (let index = 0; index < list.length; index += 1) {
      const column = index % columns.current;
      const row = Math.floor(index / columns.current);
      context.globalAlpha = list[index] ?? 0;
      context.fillRect(column * step, row * step, square, square);
    }
    context.globalAlpha = 1;
  });

  return <canvas ref={canvas} aria-hidden="true" data-slot="flickering-grid" className={cn("pointer-events-none absolute inset-0 -z-10 size-full text-primary", className)} />;
}

export { FlickeringGrid };
