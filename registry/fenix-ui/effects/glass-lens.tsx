"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";
import type { GlassOptics } from "@/registry/fenix-ui/lib/glass-optics";

type GlassLensProps = {
  size?: number;
  initial?: { x: number; y: number };
  optics?: Partial<GlassOptics>;
  label?: string;
  className?: string;
};

function GlassLens({ size = 160, initial = { x: 0.5, y: 0.5 }, optics, label = "Lente", className }: GlassLensProps) {
  const [position, setPosition] = useState(initial);
  const drag = useRef<{ x: number; y: number; start: { x: number; y: number }; width: number; height: number } | null>(null);
  const lens: Partial<GlassOptics> = { refraction: 1.7, thickness: size * 0.32, bevel: size * 0.42, dispersion: 0.45, frost: 0, specular: 0.7, tint: 0.02, saturation: 1.25, zoom: 0.35, ...optics };

  const clamp = (value: number) => Math.min(1, Math.max(0, value));

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const parent = event.currentTarget.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY, start: position, width: rect.width, height: rect.height };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current) return;
    setPosition({ x: clamp(current.start.x + (event.clientX - current.x) / current.width), y: clamp(current.start.y + (event.clientY - current.y) / current.height) });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const parent = event.currentTarget.parentElement;
    if (!parent) return;
    const step = event.shiftKey ? 40 : 10;
    const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    const rect = parent.getBoundingClientRect();
    setPosition((current) => ({ x: clamp(current.x + move[0] / rect.width), y: clamp(current.y + move[1] / rect.height) }));
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${label}: trascinala o usa le frecce per spostarla`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => {
        drag.current = null;
      }}
      onPointerCancel={() => {
        drag.current = null;
      }}
      onKeyDown={onKeyDown}
      className={cn("absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/60 active:cursor-grabbing", className)}
      style={{ left: `${position.x * 100}%`, top: `${position.y * 100}%`, width: size, height: size }}
    >
      <GlassSurface radius={size / 2} optics={lens} className="size-full" />
    </div>
  );
}

export { GlassLens };
