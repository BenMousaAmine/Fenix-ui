"use client";

import { useId, useRef, type ReactNode } from "react";
import { useMotionValueEvent, useReducedMotion, useTransform, useVelocity, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

type MotionBlurProps = {
  x: MotionValue<number>;
  children: ReactNode;
  max?: number;
  className?: string;
};

function MotionBlur({ x, children, max = 14, className }: MotionBlurProps) {
  const id = useId().replace(/:/g, "");
  const blur = useRef<SVGFEGaussianBlurElement>(null);
  const reduce = useReducedMotion();
  const velocity = useVelocity(x);
  const amount = useTransform(velocity, (value) => Math.min(max, Math.abs(value) / 120));
  useMotionValueEvent(amount, "change", (value) => {
    if (reduce) return;
    blur.current?.setAttribute("stdDeviation", `${value.toFixed(2)} 0`);
  });
  return (
    <div data-slot="motion-blur" className={cn("relative", className)}>
      <svg aria-hidden="true" className="absolute size-0">
        <filter id={`blur-${id}`} x="-30%" y="0" width="160%" height="100%">
          <feGaussianBlur ref={blur} in="SourceGraphic" stdDeviation="0 0" />
        </filter>
      </svg>
      <div style={{ filter: `url(#blur-${id})` }}>{children}</div>
    </div>
  );
}

export { MotionBlur };
