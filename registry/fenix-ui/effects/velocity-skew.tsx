"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { cn } from "@/lib/utils";

type VelocitySkewProps = {
  children: ReactNode;
  max?: number;
  stretch?: boolean;
  className?: string;
};

function VelocitySkew({ children, max = 8, stretch = true, className }: VelocitySkewProps) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { stiffness: 320, damping: 48 });
  const skewY = useTransform(smooth, [-3000, 0, 3000], [max, 0, -max], { clamp: true });
  const scaleY = useTransform(smooth, [-3000, 0, 3000], [1.06, 1, 1.06], { clamp: true });
  return (
    <motion.div data-slot="velocity-skew" style={reduce ? undefined : { skewY, scaleY: stretch ? scaleY : 1 }} className={cn("will-change-transform", className)}>
      {children}
    </motion.div>
  );
}

export { VelocitySkew };
