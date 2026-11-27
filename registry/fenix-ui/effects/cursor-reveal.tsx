"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { usePointerVars } from "@/registry/fenix-ui/hooks/use-pointer-vars";

type CursorRevealProps = {
  base: ReactNode;
  revealed: ReactNode;
  radius?: number;
  className?: string;
};

function CursorReveal({ base, revealed, radius = 120, className }: CursorRevealProps) {
  const onPointerMove = usePointerVars<HTMLDivElement>();
  const mask = `radial-gradient(${radius}px circle at var(--mx, -999px) var(--my, -999px), #000 60%, transparent 100%)`;
  return (
    <div data-slot="cursor-reveal" onPointerMove={onPointerMove} className={cn("group/reveal relative isolate overflow-hidden", className)}>
      <div className="size-full">{base}</div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[var(--fenix-duration-snappy)] group-hover/reveal:opacity-100" style={{ maskImage: mask, WebkitMaskImage: mask }}>
        {revealed}
      </div>
    </div>
  );
}

export { CursorReveal };
