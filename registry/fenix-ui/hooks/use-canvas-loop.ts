"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useReducedMotion } from "motion/react";

export type CanvasFrame = {
  context: CanvasRenderingContext2D;
  canvas: HTMLCanvasElement;
  width: number;
  height: number;
  time: number;
  delta: number;
  still: boolean;
  resized: boolean;
};

type CanvasLoopOptions = {
  animate?: boolean;
};

export function useCanvasLoop(ref: RefObject<HTMLCanvasElement | null>, draw: (frame: CanvasFrame) => void, { animate = true }: CanvasLoopOptions = {}): void {
  const reduce = useReducedMotion();
  const drawRef = useRef(draw);

  useEffect(() => {
    drawRef.current = draw;
  });

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const still = Boolean(reduce) || !animate;
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let resized = true;
    const start = performance.now();
    let last = start;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      resized = true;
    };

    const render = (now: number) => {
      const delta = Math.min(64, now - last);
      last = now;
      drawRef.current({ context, canvas, width, height, time: still ? 0 : now - start, delta, still, resized });
      resized = false;
    };

    const loop = (now: number) => {
      if (visible && !document.hidden) render(now);
      else last = now;
      frame = requestAnimationFrame(loop);
    };

    resize();
    render(performance.now());
    if (!still) frame = requestAnimationFrame(loop);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (still) render(performance.now());
    });
    resizeObserver.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    intersection.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
    };
  }, [ref, reduce, animate]);
}

export function readPalette(holder: HTMLElement | null): Array<string> {
  if (!holder) return [];
  return Array.from(holder.children).map((child) => getComputedStyle(child).color);
}
