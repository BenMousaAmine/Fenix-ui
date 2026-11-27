"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type PixelateImageProps = {
  src: string;
  alt: string;
  from?: number;
  duration?: number;
  className?: string;
};

function PixelateImage({ src, alt, from = 48, duration = 1200, className }: PixelateImageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inView = useInView(canvasRef, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const image = new Image();
    const source = document.createElement("canvas");
    let frame = 0;
    const draw = (block: number) => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth * ratio;
      const height = canvas.clientHeight * ratio;
      canvas.width = width;
      canvas.height = height;
      const scale = Math.min(source.width / width, source.height / height);
      const sw = width * scale;
      const sh = height * scale;
      const sx = (source.width - sw) / 2;
      const sy = (source.height - sh) / 2;
      if (block <= 1) {
        context.imageSmoothingEnabled = true;
        context.drawImage(source, sx, sy, sw, sh, 0, 0, width, height);
        return;
      }
      const small = Math.max(1, Math.round(width / block));
      const smallHeight = Math.max(1, Math.round(height / block));
      context.imageSmoothingEnabled = false;
      context.drawImage(source, sx, sy, sw, sh, 0, 0, small, smallHeight);
      context.drawImage(canvas, 0, 0, small, smallHeight, 0, 0, width, height);
    };
    image.onload = () => {
      source.width = image.naturalWidth || image.width;
      source.height = image.naturalHeight || image.height;
      source.getContext("2d")?.drawImage(image, 0, 0, source.width, source.height);
      if (!inView || reduce) {
        draw(inView || reduce ? 1 : from);
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const steps = [from, from / 2, from / 4, from / 8, from / 16, 1];
        const block = steps[Math.min(steps.length - 1, Math.floor(progress * steps.length))] ?? 1;
        draw(block);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    image.src = src;
    return () => cancelAnimationFrame(frame);
  }, [src, from, duration, inView, reduce]);

  return <canvas ref={canvasRef} role="img" aria-label={alt} data-slot="pixelate-image" className={cn("size-full", className)} />;
}

export { PixelateImage };
