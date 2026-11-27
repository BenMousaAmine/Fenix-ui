"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { cn } from "@/lib/utils";

type KineticTextProps = {
  text: string;
  direction?: 1 | -1;
  className?: string;
};

function KineticText({ text, direction = 1, className }: KineticTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress, scrollY } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], direction === 1 ? ["10%", "-40%"] : ["-40%", "10%"]);
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { stiffness: 300, damping: 50 });
  const skew = useTransform(smooth, [-2000, 0, 2000], [-12, 0, 12], { clamp: true });
  return (
    <div ref={ref} data-slot="kinetic-text" aria-label={text} className={cn("overflow-hidden whitespace-nowrap", className)}>
      <motion.div aria-hidden="true" style={reduce ? undefined : { x, skewX: skew }} className="inline-block will-change-transform">
        {`${text} — ${text} — ${text}`}
      </motion.div>
    </div>
  );
}

export { KineticText };
