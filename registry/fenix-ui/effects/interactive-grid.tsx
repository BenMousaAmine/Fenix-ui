"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type InteractiveGridProps = {
  cell?: number;
  fade?: number;
  className?: string;
};

function InteractiveGrid({ cell = 44, fade = 900, className }: InteractiveGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ columns: 0, rows: 0 });
  const last = useRef(-1);
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const columns = Math.ceil(entry.contentRect.width / cell);
      const rows = Math.ceil(entry.contentRect.height / cell);
      setSize((current) => (current.columns === columns && current.rows === rows ? current : { columns, rows }));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [cell]);

  const light = (index: number) => {
    const target = ref.current?.children[index] as HTMLElement | undefined;
    if (!target) return;
    target.style.transition = "none";
    target.style.backgroundColor = "color-mix(in oklch, var(--primary) 38%, transparent)";
    requestAnimationFrame(() => {
      target.style.transition = `background-color ${reduce ? 200 : fade}ms ease-out`;
      target.style.backgroundColor = "transparent";
    });
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const column = Math.floor((event.clientX - rect.left) / cell);
    const row = Math.floor((event.clientY - rect.top) / cell);
    if (column < 0 || row < 0 || column >= size.columns || row >= size.rows) return;
    const index = row * size.columns + column;
    if (index === last.current) return;
    last.current = index;
    light(index);
  };

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-slot="interactive-grid"
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        last.current = -1;
      }}
      className={cn("absolute inset-0 -z-10 grid overflow-hidden [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]", className)}
      style={{ gridTemplateColumns: `repeat(${size.columns}, ${cell}px)`, gridAutoRows: `${cell}px` }}
    >
      {Array.from({ length: size.columns * size.rows }, (_, index) => (
        <span key={index} className="border-b border-r border-border/70" />
      ))}
    </div>
  );
}

export { InteractiveGrid };
