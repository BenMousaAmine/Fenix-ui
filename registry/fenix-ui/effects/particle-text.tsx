"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type ParticleTextProps = {
  text: string;
  className?: string;
  gap?: number;
  radius?: number;
  fontWeight?: number;
};

type Dot = { x: number; y: number; hx: number; hy: number; vx: number; vy: number };

function ParticleText({ text, className, gap = 4, radius = 70, fontWeight = 700 }: ParticleTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !context) return;
    let dots: Dot[] = [];
    let frame = 0;
    let visible = true;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999 };
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    const build = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(1, 0, 0, 1, 0, 0);
      const family = getComputedStyle(canvas).fontFamily;
      const fontSize = Math.min(height * 0.8, (width / Math.max(text.length, 1)) * 1.7);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#000";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.font = `${fontWeight} ${fontSize * ratio}px ${family}`;
      context.fillText(text, canvas.width / 2, canvas.height / 2);
      const data = context.getImageData(0, 0, canvas.width, canvas.height).data;
      const step = Math.max(2, Math.round(gap * ratio));
      dots = [];
      for (let y = 0; y < canvas.height; y += step) {
        for (let x = 0; x < canvas.width; x += step) {
          if ((data[(y * canvas.width + x) * 4 + 3] ?? 0) > 128) {
            const px = x / ratio;
            const py = y / ratio;
            dots.push({ x: px + (Math.random() - 0.5) * 40, y: py + (Math.random() - 0.5) * 40, hx: px, hy: py, vx: 0, vy: 0 });
          }
        }
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (reduce) for (const dot of dots) {
        dot.x = dot.hx;
        dot.y = dot.hy;
      }
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = getComputedStyle(canvas).color;
      const size = Math.max(1.2, gap * 0.45);
      for (const dot of dots) {
        if (!reduce) {
          const dx = dot.x - pointer.x;
          const dy = dot.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance < radius && distance > 0) {
            const force = (1 - distance / radius) * 3;
            dot.vx += (dx / distance) * force;
            dot.vy += (dy / distance) * force;
          }
          dot.vx += (dot.hx - dot.x) * 0.06;
          dot.vy += (dot.hy - dot.y) * 0.06;
          dot.vx *= 0.82;
          dot.vy *= 0.82;
          dot.x += dot.vx;
          dot.y += dot.vy;
        }
        context.fillRect(dot.x - size / 2, dot.y - size / 2, size, size);
      }
    };

    const loop = () => {
      if (visible && !document.hidden) draw();
      frame = requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    build();
    draw();
    if (!reduce) frame = requestAnimationFrame(loop);
    const resize = new ResizeObserver(() => {
      build();
      draw();
    });
    resize.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    intersection.observe(canvas);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [text, gap, radius, fontWeight, reduce]);

  return (
    <div data-slot="particle-text" className={cn("relative h-40 w-full", className)}>
      <span className="sr-only">{text}</span>
      <canvas ref={canvasRef} aria-hidden="true" className="size-full font-sans text-foreground" />
    </div>
  );
}

export { ParticleText };
