"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";
import { springSpecs, toPhysics } from "@/registry/fenix-ui/lib/motion";

const holoSpring = toPhysics(springSpecs.smooth);

const foil =
  "repeating-linear-gradient(115deg, oklch(0.78 0.16 20) 0%, oklch(0.85 0.15 85) 7%, oklch(0.82 0.16 150) 14%, oklch(0.78 0.14 220) 21%, oklch(0.72 0.18 300) 28%, oklch(0.78 0.16 20) 35%)";

const sparkle =
  "repeating-radial-gradient(circle at 30% 30%, oklch(1 0 0 / 0.5) 0 1px, transparent 1px 7px), repeating-radial-gradient(circle at 70% 60%, oklch(1 0 0 / 0.35) 0 1px, transparent 1px 11px)";

type HoloCardProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children?: ReactNode;
  max?: number;
};

function HoloCard({ className, max = 14, children, style, onPointerMove, onPointerLeave, ...props }: HoloCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), holoSpring);
  const rotateY = useSpring(useMotionValue(0), holoSpring);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event);
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    element.style.setProperty("--px", px.toFixed(3));
    element.style.setProperty("--py", py.toFixed(3));
    if (reduce) return;
    rotateX.set((0.5 - py) * max * 2);
    rotateY.set((px - 0.5) * max * 2);
  };

  const handleLeave = (event: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      data-slot="holo-card"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 800, ...style }}
      className={cn("group/holo relative isolate overflow-hidden rounded-2xl border border-white/15 bg-fenix-black text-fenix-white shadow-lg will-change-transform", className)}
      {...props}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 mix-blend-color-dodge transition-opacity duration-[var(--fenix-duration-smooth)] group-hover/holo:opacity-80"
        style={{
          backgroundImage: `${sparkle}, ${foil}`,
          backgroundSize: "auto, 300% 300%",
          backgroundPosition: "0 0, calc(var(--px, 0.5) * 100%) calc(var(--py, 0.5) * 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-[var(--fenix-duration-snappy)] group-hover/holo:opacity-100"
        style={{ background: "radial-gradient(farthest-corner circle at calc(var(--px, 0.5) * 100%) calc(var(--py, 0.5) * 100%), oklch(1 0 0 / 0.8) 0%, oklch(1 0 0 / 0.15) 35%, transparent 70%)" }}
      />
    </motion.div>
  );
}

export { HoloCard };
