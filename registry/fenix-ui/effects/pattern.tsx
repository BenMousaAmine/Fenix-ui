import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type PatternVariant = "dots" | "grid" | "lines" | "cross";

type PatternProps = {
  variant?: PatternVariant;
  size?: number;
  color?: string;
  fade?: "none" | "radial" | "bottom";
  className?: string;
};

function backgroundFor(variant: PatternVariant, color: string): string {
  switch (variant) {
    case "dots":
      return `radial-gradient(${color} 1px, transparent 1px)`;
    case "grid":
      return `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`;
    case "lines":
      return `repeating-linear-gradient(45deg, ${color} 0 1px, transparent 1px var(--pattern-size))`;
    case "cross":
      return `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px), radial-gradient(${color} 1.5px, transparent 1.5px)`;
  }
}

const masks = {
  none: undefined,
  radial: "radial-gradient(ellipse at center, #000 30%, transparent 75%)",
  bottom: "linear-gradient(to bottom, #000 40%, transparent)",
} as const;

function Pattern({ variant = "dots", size = 24, color = "color-mix(in oklch, var(--foreground) 14%, transparent)", fade = "radial", className }: PatternProps) {
  const mask = masks[fade];
  return (
    <div
      aria-hidden="true"
      data-slot="pattern"
      className={cn("pointer-events-none absolute inset-0 -z-10", className)}
      style={
        {
          "--pattern-size": `${size}px`,
          backgroundImage: backgroundFor(variant, color),
          backgroundSize: variant === "lines" ? undefined : `${size}px ${size}px`,
          maskImage: mask,
          WebkitMaskImage: mask,
        } as CSSProperties
      }
    />
  );
}

type RetroGridProps = {
  className?: string;
  size?: number;
  angle?: number;
  color?: string;
};

function RetroGrid({ className, size = 48, angle = 65, color = "color-mix(in oklch, var(--primary) 45%, transparent)" }: RetroGridProps) {
  const mask = "linear-gradient(to bottom, transparent, #000 40%)";
  return (
    <div aria-hidden="true" data-slot="retro-grid" className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden perspective-[220px]", className)}>
      <div className="absolute inset-0" style={{ transform: `rotateX(${angle}deg)`, maskImage: mask, WebkitMaskImage: mask }}>
        <div
          data-fenix-motion
          className="absolute -inset-y-[200%] inset-x-[-50%] [animation:fenix-grid-scroll_1.6s_linear_infinite]"
          style={
            {
              "--grid-size": `${size}px`,
              backgroundImage: `linear-gradient(to right, ${color} 1px, transparent 0), linear-gradient(to bottom, ${color} 1px, transparent 0)`,
              backgroundSize: `${size}px ${size}px`,
            } as CSSProperties
          }
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
    </div>
  );
}

export { Pattern, RetroGrid };
