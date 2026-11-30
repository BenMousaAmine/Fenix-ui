"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { useCanvasLoop } from "@/registry/fenix-ui/hooks/use-canvas-loop";

type Particle = { angle: number; radius: number; speed: number; drift: number; hue: number; size: number };

type VortexProps = {
  count?: number;
  hue?: number;
  spread?: number;
  className?: string;
};

function Vortex({ count = 300, hue = 262, spread = 90, className }: VortexProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Array<Particle>>([]);

  useCanvasLoop(canvas, ({ context, width, height, delta, still, resized }) => {
    const reach = Math.hypot(width, height) / 2;
    if (resized || particles.current.length !== count) {
      particles.current = Array.from({ length: count }, () => ({
        angle: Math.random() * Math.PI * 2,
        radius: 20 + Math.random() * reach,
        speed: 0.0002 + Math.random() * 0.0006,
        drift: 0.004 + Math.random() * 0.012,
        hue: hue + (Math.random() - 0.5) * spread,
        size: 0.6 + Math.random() * 1.6,
      }));
      context.clearRect(0, 0, width, height);
    }
    context.globalCompositeOperation = "destination-out";
    context.fillStyle = still ? "rgba(0,0,0,1)" : "rgba(0,0,0,0.08)";
    context.fillRect(0, 0, width, height);
    context.globalCompositeOperation = "lighter";
    const cx = width / 2;
    const cy = height / 2;
    for (const particle of particles.current) {
      if (!still) {
        particle.angle += particle.speed * delta * (reach / Math.max(particle.radius, 30));
        particle.radius -= particle.drift * delta;
        if (particle.radius < 12) {
          particle.radius = reach;
          particle.angle = Math.random() * Math.PI * 2;
        }
      }
      const x = cx + Math.cos(particle.angle) * particle.radius;
      const y = cy + Math.sin(particle.angle) * particle.radius * 0.62;
      const light = Math.min(1, 1.2 - particle.radius / reach);
      context.fillStyle = `oklch(${0.55 + light * 0.3} 0.2 ${particle.hue} / ${0.35 + light * 0.6})`;
      context.beginPath();
      context.arc(x, y, particle.size, 0, Math.PI * 2);
      context.fill();
    }
    context.globalCompositeOperation = "source-over";
  });

  return <canvas ref={canvas} aria-hidden="true" data-slot="vortex" className={cn("pointer-events-none absolute inset-0 -z-10 size-full", className)} />;
}

export { Vortex };
