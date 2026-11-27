"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type CursorTrailProps = {
  children?: ReactNode;
  variant?: "ribbon" | "sparks";
  color?: string;
  className?: string;
};

type Point = { x: number; y: number; life: number; vx: number; vy: number };

function CursorTrail({ children, variant = "ribbon", color, className }: CursorTrailProps) {
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = root.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!element || !canvas || !context) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(pointer: fine)").matches) return;
    let points: Point[] = [];
    let frame = 0;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = element.clientWidth * ratio;
      canvas.height = element.clientHeight * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (variant === "sparks") {
        for (let index = 0; index < 3; index += 1) points.push({ x, y, life: 1, vx: (Math.random() - 0.5) * 3, vy: (Math.random() - 0.5) * 3 - 1 });
      } else points.push({ x, y, life: 1, vx: 0, vy: 0 });
    };
    const draw = () => {
      const stroke = color ?? getComputedStyle(canvas).color;
      context.clearRect(0, 0, element.clientWidth, element.clientHeight);
      points = points.map((point) => ({ ...point, x: point.x + point.vx, y: point.y + point.vy, vy: point.vy + (variant === "sparks" ? 0.08 : 0), life: point.life - (variant === "sparks" ? 0.03 : 0.045) })).filter((point) => point.life > 0);
      if (variant === "ribbon") {
        for (let index = 1; index < points.length; index += 1) {
          const previous = points[index - 1];
          const current = points[index];
          if (!previous || !current) continue;
          context.strokeStyle = stroke;
          context.globalAlpha = current.life;
          context.lineWidth = current.life * 10;
          context.lineCap = "round";
          context.beginPath();
          context.moveTo(previous.x, previous.y);
          context.lineTo(current.x, current.y);
          context.stroke();
        }
      } else {
        for (const point of points) {
          context.fillStyle = stroke;
          context.globalAlpha = point.life;
          context.beginPath();
          context.arc(point.x, point.y, point.life * 3, 0, Math.PI * 2);
          context.fill();
        }
      }
      context.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };
    resize();
    frame = requestAnimationFrame(draw);
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    element.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      element.removeEventListener("pointermove", onMove);
    };
  }, [variant, color]);

  return (
    <div ref={root} data-slot="cursor-trail" className={cn("relative isolate overflow-hidden", className)}>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 size-full text-primary" />
      {children}
    </div>
  );
}

export { CursorTrail };
