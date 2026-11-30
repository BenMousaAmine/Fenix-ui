"use client";

import { useId, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type ElectricBorderProps = {
  children: ReactNode;
  color?: string;
  radius?: number;
  intensity?: number;
  speed?: number;
  className?: string;
};

function ElectricBorder({ children, color = "var(--fenix-cyan-9)", radius = 24, intensity = 6, speed = 1, className }: ElectricBorderProps) {
  const reduce = useReducedMotion();
  const id = `electric-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const duration = `${Math.max(0.4, 6 / speed)}s`;
  return (
    <div data-slot="electric-border" className={cn("relative isolate", className)} style={{ borderRadius: radius }}>
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          <feTurbulence type="turbulence" baseFrequency="0.022" numOctaves="8" seed="2" result="noise">
            {!reduce && <animate attributeName="seed" values="1;2;3;4;5;6;7;8;9;10" dur={duration} repeatCount="indefinite" calcMode="discrete" />}
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={intensity * 2} xChannelSelector="R" yChannelSelector="B" />
        </filter>
      </svg>
      <span aria-hidden="true" className="pointer-events-none absolute -inset-0.5 border-2" style={{ borderColor: color, borderRadius: radius, filter: `url(#${id})` }} />
      <span aria-hidden="true" className="pointer-events-none absolute -inset-0.5 border-2 opacity-60 blur-[3px]" style={{ borderColor: color, borderRadius: radius }} />
      <span aria-hidden="true" className="pointer-events-none absolute -inset-3 -z-10 opacity-35 blur-2xl" style={{ background: color, borderRadius: radius + 12 }} />
      <div className="relative" style={{ borderRadius: radius }}>
        {children}
      </div>
    </div>
  );
}

export { ElectricBorder };
