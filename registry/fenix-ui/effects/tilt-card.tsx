"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";
import { spring, springSpecs, toPhysics } from "@/registry/fenix-ui/lib/motion";

type TiltCardProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children?: ReactNode;
  max?: number;
  glare?: boolean;
  hoverScale?: number;
  gyroscope?: boolean;
};

const tiltSpring = toPhysics(springSpecs.snappy);

function TiltCard({ className, max = 10, glare = true, hoverScale = 1.02, gyroscope = false, children, style, onPointerMove, onPointerLeave, ...props }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), tiltSpring);
  const rotateY = useSpring(useMotionValue(0), tiltSpring);

  useEffect(() => {
    if (!gyroscope || reduce || typeof window === "undefined" || !("DeviceOrientationEvent" in window)) return;
    const onOrientation = (event: DeviceOrientationEvent) => {
      if (event.beta == null || event.gamma == null) return;
      rotateX.set(Math.max(-max, Math.min(max, (event.beta - 45) / 3)));
      rotateY.set(Math.max(-max, Math.min(max, event.gamma / 3)));
    };
    window.addEventListener("deviceorientation", onOrientation);
    return () => window.removeEventListener("deviceorientation", onOrientation);
  }, [gyroscope, reduce, max, rotateX, rotateY]);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event);
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    element.style.setProperty("--mx", `${px * 100}%`);
    element.style.setProperty("--my", `${py * 100}%`);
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
      data-slot="tilt-card"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileHover={reduce ? undefined : { scale: hoverScale }}
      transition={spring.snappy}
      style={{ rotateX, rotateY, transformPerspective: 900, ...style }}
      className={cn("group/tilt relative isolate overflow-hidden rounded-2xl border border-border bg-card will-change-transform", className)}
      {...props}
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-soft-light transition-opacity duration-[var(--fenix-duration-snappy)] group-hover/tilt:opacity-100"
          style={{ background: "radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), oklch(1 0 0 / 0.55), transparent 60%)" }}
        />
      )}
    </motion.div>
  );
}

export { TiltCard };
