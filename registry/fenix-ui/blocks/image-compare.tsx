"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ImageCompareProps = {
  before: ReactNode;
  after: ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
  initial?: number;
  label?: string;
  className?: string;
};

function ImageCompare({ before, after, beforeLabel = "Before", afterLabel = "After", initial = 50, label = "Before and after comparison", className }: ImageCompareProps) {
  const [position, setPosition] = useState(initial);
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fromPointer = (event: PointerEvent<HTMLElement>) => {
    const rect = frame.current?.getBoundingClientRect();
    if (!rect) return;
    setPosition(Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100)));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 2;
    const moves: Record<string, number> = { ArrowLeft: -step, ArrowRight: step, Home: -100, End: 100 };
    const delta = moves[event.key];
    if (delta === undefined) return;
    event.preventDefault();
    setPosition((current) => Math.min(100, Math.max(0, current + delta)));
  };

  return (
    <div
      ref={frame}
      data-slot="image-compare"
      className={cn("relative isolate select-none overflow-hidden rounded-2xl", className)}
      onPointerDown={(event) => {
        dragging.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        fromPointer(event);
      }}
      onPointerMove={(event) => {
        if (dragging.current) fromPointer(event);
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
      style={{ touchAction: "pan-y" }}
    >
      <div className="relative">{after}</div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        {before}
      </div>
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-caption font-medium text-white backdrop-blur-sm">{beforeLabel}</span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-caption font-medium text-white backdrop-blur-sm">{afterLabel}</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgb(0_0_0/0.4)]" style={{ left: `${position}%` }} />
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% ${beforeLabel.toLowerCase()}`}
        onKeyDown={onKeyDown}
        className="absolute top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-white text-fenix-gray-12 shadow-lg outline-none ring-1 ring-black/10 focus-visible:ring-4 focus-visible:ring-ring/60"
        style={{ left: `${position}%` }}
      >
        <ChevronsLeftRight className="size-4" aria-hidden="true" />
      </div>
    </div>
  );
}

export { ImageCompare };
