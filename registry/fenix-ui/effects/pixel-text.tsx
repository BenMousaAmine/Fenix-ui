"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type PixelTextProps = {
  text: string;
  cell?: number;
  variant?: "pixel" | "led";
  className?: string;
};

function PixelText({ text, cell = 8, variant = "led", className }: PixelTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !context) return;
    const draw = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const columns = Math.floor(width / cell);
      const rows = Math.floor(height / cell);
      const sample = document.createElement("canvas");
      sample.width = columns;
      sample.height = rows;
      const sampleContext = sample.getContext("2d", { willReadFrequently: true });
      if (!sampleContext) return;
      sampleContext.fillStyle = "#000";
      sampleContext.textAlign = "center";
      sampleContext.textBaseline = "middle";
      sampleContext.font = `700 ${Math.min(rows * 0.85, (columns / Math.max(text.length, 1)) * 1.6)}px ${getComputedStyle(canvas).fontFamily}`;
      sampleContext.fillText(text, columns / 2, rows / 2 + 1);
      const data = sampleContext.getImageData(0, 0, columns, rows).data;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      const color = getComputedStyle(canvas).color;
      const offsetX = (width - columns * cell) / 2;
      const offsetY = (height - rows * cell) / 2;
      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < columns; x += 1) {
          const on = (data[(y * columns + x) * 4 + 3] ?? 0) > 110;
          const cx = offsetX + x * cell + cell / 2;
          const cy = offsetY + y * cell + cell / 2;
          if (variant === "led") {
            context.globalAlpha = on ? 1 : 0.08;
            context.shadowColor = on ? color : "transparent";
            context.shadowBlur = on ? cell : 0;
            context.fillStyle = color;
            context.beginPath();
            context.arc(cx, cy, cell * 0.36, 0, Math.PI * 2);
            context.fill();
          } else if (on) {
            context.globalAlpha = 1;
            context.shadowBlur = 0;
            context.fillStyle = color;
            context.fillRect(cx - cell / 2 + 0.5, cy - cell / 2 + 0.5, cell - 1, cell - 1);
          }
        }
      }
      context.globalAlpha = 1;
      context.shadowBlur = 0;
    };
    draw();
    const resize = new ResizeObserver(draw);
    resize.observe(canvas);
    return () => resize.disconnect();
  }, [text, cell, variant]);

  return (
    <div data-slot="pixel-text" className={cn("relative h-32 w-full", className)}>
      <span className="sr-only">{text}</span>
      <canvas ref={canvasRef} aria-hidden="true" className="size-full font-sans text-primary" />
    </div>
  );
}

export { PixelText };
