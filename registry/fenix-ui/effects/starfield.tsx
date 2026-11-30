"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { useCanvasLoop } from "@/registry/fenix-ui/hooks/use-canvas-loop";

type Star = { x: number; y: number; r: number; phase: number; speed: number };
type Shooting = { x: number; y: number; vx: number; vy: number; life: number };

type StarfieldProps = {
  density?: number;
  shootingEvery?: number;
  className?: string;
};

function Starfield({ density = 0.0007, shootingEvery = 2600, className }: StarfieldProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stars = useRef<Array<Star>>([]);
  const shooting = useRef<Array<Shooting>>([]);
  const nextShot = useRef(1200);

  useCanvasLoop(canvas, ({ context, width, height, time, delta, still, resized }) => {
    if (resized) {
      const count = Math.round(width * height * density);
      stars.current = Array.from({ length: count }, () => ({ x: Math.random() * width, y: Math.random() * height, r: Math.random() * 1.2 + 0.2, phase: Math.random() * Math.PI * 2, speed: 0.6 + Math.random() * 1.8 }));
    }
    context.clearRect(0, 0, width, height);
    context.fillStyle = getComputedStyle(context.canvas).color;
    for (const star of stars.current) {
      context.globalAlpha = still ? 0.7 : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(star.phase + (time / 1000) * star.speed));
      context.beginPath();
      context.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      context.fill();
    }
    if (!still) {
      nextShot.current -= delta;
      if (nextShot.current <= 0) {
        nextShot.current = shootingEvery * (0.6 + Math.random() * 0.8);
        const fromLeft = Math.random() > 0.5;
        shooting.current.push({ x: fromLeft ? Math.random() * width * 0.5 : width * (0.5 + Math.random() * 0.5), y: Math.random() * height * 0.4, vx: (fromLeft ? 1 : -1) * (0.5 + Math.random() * 0.4), vy: 0.22 + Math.random() * 0.2, life: 1 });
      }
      shooting.current = shooting.current.filter((shot) => {
        shot.x += shot.vx * delta;
        shot.y += shot.vy * delta;
        shot.life -= delta / 1100;
        if (shot.life <= 0) return false;
        const tail = 90;
        const length = Math.hypot(shot.vx, shot.vy);
        const gradient = context.createLinearGradient(shot.x, shot.y, shot.x - (shot.vx / length) * tail, shot.y - (shot.vy / length) * tail);
        gradient.addColorStop(0, "rgba(255,255,255,0.95)");
        gradient.addColorStop(1, "rgba(255,255,255,0)");
        context.globalAlpha = shot.life;
        context.strokeStyle = gradient;
        context.lineWidth = 1.6;
        context.beginPath();
        context.moveTo(shot.x, shot.y);
        context.lineTo(shot.x - (shot.vx / length) * tail, shot.y - (shot.vy / length) * tail);
        context.stroke();
        return true;
      });
    }
    context.globalAlpha = 1;
  });

  return <canvas ref={canvas} aria-hidden="true" data-slot="starfield" className={cn("pointer-events-none absolute inset-0 -z-10 size-full text-white", className)} />;
}

export { Starfield };
