"use client";

import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { usePointerVars } from "@/registry/fenix-ui/hooks/use-pointer-vars";

type SpotlightCardProps = ComponentProps<"div"> & {
  color?: string;
  radius?: number;
};

function SpotlightCard({ className, color = "color-mix(in oklch, var(--primary) 24%, transparent)", radius = 280, onPointerMove, children, style, ...props }: SpotlightCardProps) {
  const handlePointer = usePointerVars<HTMLDivElement>(onPointerMove);
  return (
    <div
      data-slot="spotlight-card"
      onPointerMove={handlePointer}
      className={cn("group/spotlight relative isolate overflow-hidden rounded-2xl border border-border bg-card", className)}
      style={style}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-[var(--fenix-duration-snappy)] group-hover/spotlight:opacity-100"
        style={{ background: `radial-gradient(${radius}px circle at var(--mx, 50%) var(--my, 50%), ${color}, transparent 70%)` } as CSSProperties}
      />
      {children}
    </div>
  );
}

export { SpotlightCard };
