"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Spark = { x: number; y: number; angle: number; start: number };

type ClickSparkProps = {
  children: ReactNode;
  color?: string;
  count?: number;
  radius?: number;
  length?: number;
  duration?: number;
  className?: string;
};

function ClickSpark({ children, color = "var(--primary)", count = 8, radius = 22, length = 10, duration = 420, className }: ClickSparkProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sparks = useRef<Array<Spark>>([]);
  const frame = useRef(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = canvas.current;
    const parent = wrapper.current;
    if (!node || !parent) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      node.width = Math.round(entry.contentRect.width * dpr);
      node.height = Math.round(entry.contentRect.height * dpr);
      node.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    observer.observe(parent);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame.current);
    };
  }, []);

  const draw = (time: number) => {
    const node = canvas.current;
    const context = node?.getContext("2d");
    if (!node || !context) return;
    context.clearRect(0, 0, node.width, node.height);
    const resolved = getComputedStyle(node).color;
    context.strokeStyle = resolved;
    context.lineWidth = 2;
    context.lineCap = "round";
    sparks.current = sparks.current.filter((spark) => {
      const progress = (time - spark.start) / duration;
      if (progress >= 1) return false;
      const ease = 1 - Math.pow(1 - progress, 3);
      const distance = ease * radius;
      const size = length * (1 - ease);
      context.globalAlpha = 1 - progress;
      context.beginPath();
      context.moveTo(spark.x + Math.cos(spark.angle) * distance, spark.y + Math.sin(spark.angle) * distance);
      context.lineTo(spark.x + Math.cos(spark.angle) * (distance + size), spark.y + Math.sin(spark.angle) * (distance + size));
      context.stroke();
      return true;
    });
    context.globalAlpha = 1;
    frame.current = sparks.current.length ? window.requestAnimationFrame(draw) : 0;
  };

  return (
    <div
      ref={wrapper}
      data-slot="click-spark"
      className={cn("relative", className)}
      onPointerDown={(event) => {
        if (reduce) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const now = performance.now();
        for (let index = 0; index < count; index += 1) {
          sparks.current.push({ x: event.clientX - rect.left, y: event.clientY - rect.top, angle: (Math.PI * 2 * index) / count, start: now });
        }
        if (!frame.current) frame.current = window.requestAnimationFrame(draw);
      }}
    >
      {children}
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 size-full" style={{ color }} />
    </div>
  );
}

export { ClickSpark };
