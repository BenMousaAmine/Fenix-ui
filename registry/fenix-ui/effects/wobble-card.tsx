"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";
import { spring, springSpecs, toPhysics } from "@/registry/fenix-ui/lib/motion";

const wobbleSpring = toPhysics(springSpecs.delight);

type WobbleCardProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children?: ReactNode;
  strength?: number;
};

function WobbleCard({ className, strength = 14, children, style, onPointerMove, onPointerLeave, ...props }: WobbleCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), wobbleSpring);
  const y = useSpring(useMotionValue(0), wobbleSpring);
  const innerX = useTransform(x, (value) => value * -0.6);
  const innerY = useTransform(y, (value) => value * -0.6);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event);
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * strength);
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * strength);
  };

  const handleLeave = (event: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      data-slot="wobble-card"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      transition={spring.release}
      style={{ x, y, ...style }}
      className={cn("relative overflow-hidden rounded-2xl border border-border bg-card", className)}
      {...props}
    >
      <motion.div style={{ x: innerX, y: innerY }} className="size-full">
        {children}
      </motion.div>
    </motion.div>
  );
}

export { WobbleCard };
