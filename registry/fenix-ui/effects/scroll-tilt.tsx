"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

type ScrollTiltProps = {
  children: ReactNode;
  className?: string;
  angle?: number;
};

function ScrollTilt({ children, className, angle = 22 }: ScrollTiltProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [angle, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  return (
    <div ref={ref} data-slot="scroll-tilt" className={cn("perspective-[1200px]", className)}>
      <motion.div style={reduce ? undefined : { rotateX, scale, y }} className="origin-bottom will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

export { ScrollTilt };
