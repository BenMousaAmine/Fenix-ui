"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type ParticlesProps = {
  className?: string;
  quantity?: number;
  attraction?: number;
  size?: number;
  speed?: number;
};

type Particle = { x: number; y: number; vx: number; vy: number; r: number; alpha: number };

function Particles({ className, quantity = 90, attraction = 0.04, size = 1.4, speed = 0.25 }: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const pointer = { x: -9999, y: -9999 };
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: quantity }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * speed,
        vy: (Math.random() - 0.5) * speed,
        r: size * (0.5 + Math.random()),
        alpha: 0.25 + Math.random() * 0.6,
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = getComputedStyle(canvas).color;
      for (const particle of particles) {
        if (!reduce) {
          const dx = pointer.x - particle.x;
          const dy = pointer.y - particle.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 160) {
            particle.vx += (dx / distance) * attraction * 0.1;
            particle.vy += (dy / distance) * attraction * 0.1;
          }
          particle.vx *= 0.985;
          particle.vy *= 0.985;
          particle.x = (particle.x + particle.vx + speed * 0.2 + width) % width;
          particle.y = (particle.y + particle.vy + height) % height;
        }
        context.globalAlpha = particle.alpha;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
    };

    const loop = () => {
      if (visible && !document.hidden) draw();
      frame = requestAnimationFrame(loop);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    resize();
    draw();
    if (!reduce) frame = requestAnimationFrame(loop);
    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw();
    });
    resizeObserver.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    intersection.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [quantity, attraction, size, speed, reduce]);

  return <canvas ref={canvasRef} aria-hidden="true" data-slot="particles" className={cn("pointer-events-none absolute inset-0 -z-10 size-full text-foreground/70", className)} />;
}

export { Particles };
