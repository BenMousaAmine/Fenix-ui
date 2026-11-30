"use client";

import { useEffect, useRef } from "react";
import createGlobe, { type Marker } from "cobe";
import { useTheme } from "next-themes";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type GlobeProps = {
  className?: string;
  markers?: Marker[];
  speed?: number;
};

const defaultMarkers: Marker[] = [
  { location: [45.4642, 9.19], size: 0.08 },
  { location: [41.9028, 12.4964], size: 0.06 },
  { location: [40.7128, -74.006], size: 0.08 },
  { location: [51.5072, -0.1276], size: 0.06 },
  { location: [35.6762, 139.6503], size: 0.07 },
  { location: [-33.8688, 151.2093], size: 0.05 },
];

function Globe({ className, markers = defaultMarkers, speed = 0.004 }: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ x: number; phi: number } | null>(null);
  const { resolvedTheme } = useTheme();
  const reduce = useReducedMotion();
  const dark = resolvedTheme === "dark";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let phi = 0;
    let frame = 0;
    let visible = true;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const size = canvas.offsetWidth;
    const globe = createGlobe(canvas, {
      devicePixelRatio: ratio,
      width: size * ratio,
      height: size * ratio,
      phi,
      theta: 0.25,
      dark: dark ? 1 : 0,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: dark ? 5 : 9,
      baseColor: dark ? [0.18, 0.2, 0.28] : [1, 1, 1],
      markerColor: [0.17, 0.42, 1],
      glowColor: dark ? [0.12, 0.16, 0.3] : [0.86, 0.9, 1],
      markers,
      opacity: 0.95,
    });

    const loop = () => {
      if (visible && !document.hidden) {
        if (!drag.current && !reduce) phi += speed;
        globe.update({ phi });
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const onDown = (event: PointerEvent) => {
      drag.current = { x: event.clientX, phi };
      canvas.setPointerCapture(event.pointerId);
    };
    const onMove = (event: PointerEvent) => {
      if (!drag.current) return;
      phi = drag.current.phi + (event.clientX - drag.current.x) / 180;
    };
    const onUp = () => {
      drag.current = null;
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    intersection.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      globe.destroy();
    };
  }, [dark, markers, speed, reduce]);

  return (
    <div data-slot="globe" className={cn("relative mx-auto aspect-square w-full max-w-[32rem]", className)}>
      <canvas ref={canvasRef} aria-label="Globe with office locations" role="img" className="size-full cursor-grab touch-none active:cursor-grabbing [contain:layout_paint_size]" />
    </div>
  );
}

export { Globe };
