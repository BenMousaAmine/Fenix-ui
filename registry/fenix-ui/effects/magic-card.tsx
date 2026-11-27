"use client";

import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { usePointerVars } from "@/registry/fenix-ui/hooks/use-pointer-vars";

type MagicCardProps = ComponentProps<"div"> & {
  color?: string;
  radius?: number;
  innerClassName?: string;
};

function MagicCard({ className, innerClassName, color = "var(--primary)", radius = 260, onPointerMove, children, ...props }: MagicCardProps) {
  const handlePointer = usePointerVars<HTMLDivElement>(onPointerMove);
  return (
    <div
      data-slot="magic-card"
      onPointerMove={handlePointer}
      className={cn("group/magic relative rounded-2xl p-px", className)}
      style={{ background: `radial-gradient(${radius}px circle at var(--mx, -999px) var(--my, -999px), ${color}, var(--border) 55%)` }}
      {...props}
    >
      <div className={cn("relative isolate h-full overflow-hidden rounded-[calc(var(--radius-2xl)-1px)] bg-card", innerClassName)}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-[var(--fenix-duration-snappy)] group-hover/magic:opacity-100"
          style={{ background: `radial-gradient(${radius * 0.8}px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklch, ${color} 14%, transparent), transparent 70%)` }}
        />
        {children}
      </div>
    </div>
  );
}

export { MagicCard };
