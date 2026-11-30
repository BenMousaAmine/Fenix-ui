"use client";

import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/utils";

type SpecialButtonProps = ComponentProps<"button">;

const base =
  "fenix-press relative inline-flex h-11 select-none items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-body-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-[var(--fenix-opacity-disabled)] [&_svg]:size-4 [&_svg]:shrink-0";

function ShimmerButton({ className, children, ...props }: SpecialButtonProps) {
  return (
    <button
      type="button"
      data-slot="shimmer-button"
      className={cn(base, "isolate overflow-hidden bg-[oklch(0.18_0.02_262)] text-white shadow-[0_10px_30px_-12px_var(--primary)]", className)}
      {...props}
    >
      <span
        aria-hidden="true"
        data-fenix-motion
        className="absolute inset-[-100%] -z-20 [animation:fenix-rotate-angle_3s_linear_infinite]"
        style={{ background: "conic-gradient(from var(--fenix-angle), transparent 0 75%, color-mix(in oklch, white 85%, var(--primary)) 85%, transparent 95%)" }}
      />
      <span aria-hidden="true" className="absolute inset-px -z-10 rounded-full bg-[oklch(0.18_0.02_262)] shadow-[inset_0_-6px_12px_oklch(1_0_0/0.08)]" />
      {children}
    </button>
  );
}

function RainbowButton({ className, children, ...props }: SpecialButtonProps) {
  const rainbow = "linear-gradient(90deg, oklch(0.7 0.25 20), oklch(0.8 0.18 80), oklch(0.75 0.2 150), oklch(0.7 0.18 230), oklch(0.65 0.25 300), oklch(0.7 0.25 20))";
  return (
    <button
      type="button"
      data-slot="rainbow-button"
      className={cn(base, "isolate border-2 border-transparent text-background", className)}
      style={{ backgroundImage: `linear-gradient(var(--foreground), var(--foreground)), ${rainbow}`, backgroundOrigin: "border-box", backgroundClip: "padding-box, border-box", backgroundSize: "100% 100%, 200% 100%" } as CSSProperties}
      {...props}
    >
      <span
        aria-hidden="true"
        data-fenix-motion
        className="absolute inset-x-[10%] bottom-[-30%] -z-10 h-1/2 blur-xl [animation:fenix-gradient-pan_3s_linear_infinite]"
        style={{ backgroundImage: rainbow, backgroundSize: "200% 100%" }}
      />
      {children}
    </button>
  );
}

function MovingBorderButton({ className, children, ...props }: SpecialButtonProps) {
  return (
    <button type="button" data-slot="moving-border-button" className={cn(base, "isolate overflow-hidden bg-card text-foreground", className)} {...props}>
      <span
        aria-hidden="true"
        data-fenix-motion
        className="absolute inset-[-100%] -z-20 [animation:fenix-rotate-angle_4s_linear_infinite]"
        style={{ background: "conic-gradient(from var(--fenix-angle), transparent 0 80%, var(--primary) 88%, var(--fenix-pink-9) 92%, transparent 96%)" }}
      />
      <span aria-hidden="true" className="absolute inset-[1.5px] -z-10 rounded-full bg-card" />
      {children}
    </button>
  );
}

function PulseButton({ className, children, ...props }: SpecialButtonProps) {
  return (
    <button type="button" data-slot="pulse-button" className={cn(base, "isolate bg-primary text-primary-foreground", className)} {...props}>
      <span aria-hidden="true" data-fenix-motion className="absolute inset-0 -z-10 rounded-full bg-primary [animation:fenix-ripple_1.8s_ease-out_infinite]" />
      <span aria-hidden="true" data-fenix-motion className="absolute inset-0 -z-10 rounded-full bg-primary [animation:fenix-ripple_1.8s_ease-out_0.9s_infinite]" />
      {children}
    </button>
  );
}

function GradientBorderButton({ className, children, ...props }: SpecialButtonProps) {
  return (
    <button
      type="button"
      data-slot="gradient-border-button"
      className={cn(base, "group/gradient isolate overflow-hidden bg-background p-[1.5px] text-foreground", className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-20 opacity-60 transition-opacity duration-300 group-hover/gradient:opacity-100"
        style={{ background: "linear-gradient(120deg, var(--primary), var(--fenix-pink-9), var(--fenix-amber-9))" }}
      />
      <span className="inline-flex h-full w-full items-center justify-center gap-2 rounded-full bg-background px-6 transition-colors duration-300 group-hover/gradient:bg-background/80">{children}</span>
    </button>
  );
}

export { GradientBorderButton, MovingBorderButton, PulseButton, RainbowButton, ShimmerButton };
