"use client";

import { useEffect, useMemo, useRef, type PointerEvent, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type IconCloudProps = {
  icons: ReadonlyArray<{ id: string; label: string; icon: ReactNode }>;
  size?: number;
  className?: string;
};

function IconCloud({ icons, size = 320, className }: IconCloudProps) {
  const stage = useRef<HTMLDivElement>(null);
  const rotation = useRef({ x: 0.4, y: 0, vx: 0.0016, vy: 0.0035, dragging: false, lastX: 0, lastY: 0 });
  const reduce = useReducedMotion();
  const radius = size * 0.4;

  const applyRef = useRef<() => void>(() => undefined);
  const count = icons.length;
  const points = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => {
        const phi = Math.acos(1 - (2 * (index + 0.5)) / count);
        const theta = Math.PI * (1 + Math.sqrt(5)) * index;
        return { x: Math.cos(theta) * Math.sin(phi), y: Math.sin(theta) * Math.sin(phi), z: Math.cos(phi) };
      }),
    [count],
  );

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    let frame = 0;
    let visible = true;
    const apply = () => {
      const { x: ax, y: ay } = rotation.current;
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      Array.from(node.children).forEach((child, index) => {
        const point = points[index];
        if (!point || !(child instanceof HTMLElement)) return;
        const x1 = point.x * cosY + point.z * sinY;
        const z1 = -point.x * sinY + point.z * cosY;
        const y2 = point.y * cosX - z1 * sinX;
        const z2 = point.y * sinX + z1 * cosX;
        const depth = (z2 + 1) / 2;
        child.style.transform = `translate(-50%, -50%) translate3d(${x1 * radius}px, ${y2 * radius}px, 0) scale(${0.6 + depth * 0.6})`;
        child.style.opacity = String(0.3 + depth * 0.7);
        child.style.zIndex = String(Math.round(depth * 100));
      });
    };
    const loop = () => {
      const state = rotation.current;
      if (visible && !document.hidden && !state.dragging) {
        state.x += state.vx;
        state.y += state.vy;
        state.vx += (0.0016 - state.vx) * 0.02;
        state.vy += (0.0035 - state.vy) * 0.02;
      }
      apply();
      frame = requestAnimationFrame(loop);
    };
    applyRef.current = apply;
    apply();
    if (!reduce) frame = requestAnimationFrame(loop);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    observer.observe(node);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [points, radius, reduce]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    rotation.current.dragging = true;
    rotation.current.lastX = event.clientX;
    rotation.current.lastY = event.clientY;
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = rotation.current;
    if (!state.dragging) return;
    const dx = event.clientX - state.lastX;
    const dy = event.clientY - state.lastY;
    state.lastX = event.clientX;
    state.lastY = event.clientY;
    state.y += dx * 0.008;
    state.x -= dy * 0.008;
    state.vy = dx * 0.0012;
    state.vx = -dy * 0.0012;
    if (reduce) applyRef.current();
  };

  return (
    <div
      data-slot="icon-cloud"
      role="img"
      aria-label={`Nuvola di icone: ${icons.map((icon) => icon.label).join(", ")}`}
      className={cn("relative mx-auto cursor-grab touch-none select-none active:cursor-grabbing", className)}
      style={{ width: size, height: size, maxWidth: "100%" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => {
        rotation.current.dragging = false;
      }}
      onPointerCancel={() => {
        rotation.current.dragging = false;
      }}
    >
      <div ref={stage} className="absolute inset-0">
        {icons.map((icon) => (
          <span key={icon.id} aria-hidden="true" className="absolute left-1/2 top-1/2 flex size-11 items-center justify-center rounded-2xl border border-border bg-card text-foreground shadow-md will-change-transform [&_svg]:size-5">
            {icon.icon}
          </span>
        ))}
      </div>
    </div>
  );
}

export { IconCloud };
