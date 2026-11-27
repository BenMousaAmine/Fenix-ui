"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const RAMP = " .:-=+*#%@";

type AsciiArtProps = {
  src?: string;
  columns?: number;
  animated?: boolean;
  className?: string;
  label?: string;
};

function drawSphere(context: CanvasRenderingContext2D, width: number, height: number, aspect: number, time: number) {
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.fillStyle = "#000";
  context.fillRect(0, 0, width, height);
  const radius = Math.min(height, width / aspect) * 0.45;
  context.translate(width / 2, height / 2);
  context.scale(aspect, 1);
  const lx = Math.cos(time) * radius * 0.55;
  const ly = Math.sin(time * 0.8) * radius * 0.35 - radius * 0.3;
  const gradient = context.createRadialGradient(lx, ly, radius * 0.05, 0, 0, radius * 1.05);
  gradient.addColorStop(0, "#fff");
  gradient.addColorStop(1, "#000");
  context.fillStyle = gradient;
  context.beginPath();
  context.arc(0, 0, radius, 0, Math.PI * 2);
  context.fill();
  context.setTransform(1, 0, 0, 1, 0, 0);
}

function AsciiArt({ src, columns = 64, animated = true, className, label = "Immagine in caratteri ASCII" }: AsciiArtProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const sample = document.createElement("canvas");
    const sampleContext = sample.getContext("2d", { willReadFrequently: true });
    if (!sampleContext) return;
    let image: HTMLImageElement | null = null;
    let frame = 0;
    let visible = true;

    const render = (time: number) => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const cell = width / columns;
      const rows = Math.max(1, Math.floor(height / (cell * 1.9)));
      sample.width = columns;
      sample.height = rows;
      if (image) sampleContext.drawImage(image, 0, 0, columns, rows);
      else drawSphere(sampleContext, columns, rows, height / rows / cell, time / 1400);
      const data = sampleContext.getImageData(0, 0, columns, rows).data;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      context.fillStyle = getComputedStyle(canvas).color;
      context.font = `${cell * 1.6}px ui-monospace, "Geist Mono", monospace`;
      context.textBaseline = "top";
      const lineHeight = height / rows;
      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < columns; x += 1) {
          const index = (y * columns + x) * 4;
          const brightness = ((data[index] ?? 0) * 0.299 + (data[index + 1] ?? 0) * 0.587 + (data[index + 2] ?? 0) * 0.114) / 255;
          const char = RAMP.charAt(Math.min(RAMP.length - 1, Math.floor(brightness * RAMP.length)));
          if (char !== " ") context.fillText(char, x * cell, y * lineHeight);
        }
      }
    };

    const loop = (time: number) => {
      if (visible && !document.hidden) render(time);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      render(0);
      if (animated && !reduce && !image) frame = requestAnimationFrame(loop);
    };

    if (src) {
      image = new Image();
      image.crossOrigin = "anonymous";
      image.onload = start;
      image.src = src;
    } else start();

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    intersection.observe(canvas);
    const resize = new ResizeObserver(() => render(performance.now()));
    resize.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      resize.disconnect();
    };
  }, [src, columns, animated, reduce]);

  return <canvas ref={canvasRef} role="img" aria-label={label} data-slot="ascii-art" className={cn("size-full text-primary", className)} />;
}

export { AsciiArt };
