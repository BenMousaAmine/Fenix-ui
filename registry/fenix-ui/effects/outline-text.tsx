"use client";

import { cn } from "@/lib/utils";
import { usePointerVars } from "@/registry/fenix-ui/hooks/use-pointer-vars";

type OutlineTextProps = {
  text: string;
  className?: string;
  fill?: string;
  stroke?: string;
  radius?: number;
};

function OutlineText({ text, className, fill = "var(--primary)", stroke = "var(--foreground)", radius = 140 }: OutlineTextProps) {
  const onPointerMove = usePointerVars<HTMLSpanElement>();
  return (
    <span data-slot="outline-text" onPointerMove={onPointerMove} className={cn("group/outline relative inline-block", className)}>
      <span className="text-transparent [-webkit-text-stroke-width:1.5px]" style={{ WebkitTextStrokeColor: `color-mix(in oklch, ${stroke} 55%, transparent)` }}>
        {text}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-clip-text text-transparent opacity-0 transition-opacity duration-[var(--fenix-duration-snappy)] [-webkit-background-clip:text] group-hover/outline:opacity-100"
        style={{ backgroundImage: `radial-gradient(${radius}px circle at var(--mx, 50%) var(--my, 50%), ${fill}, transparent 70%)` }}
      >
        {text}
      </span>
    </span>
  );
}

export { OutlineText };
