"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type SpotlightProps = {
  color?: string;
  side?: "left" | "right";
  intensity?: number;
  className?: string;
};

function Spotlight({ color = "white", side = "left", intensity = 0.22, className }: SpotlightProps) {
  const reduce = useReducedMotion();
  const left = side === "left";
  return (
    <div aria-hidden="true" data-slot="spotlight" className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      <motion.span
        className="absolute -top-[55%] h-[150%] w-[85%] blur-[48px]"
        style={{
          [left ? "left" : "right"]: "-18%",
          rotate: left ? -32 : 32,
          background: `radial-gradient(ellipse 48% 16% at 50% 50%, ${color} 0%, transparent 72%)`,
        }}
        initial={reduce ? false : { opacity: 0, x: left ? -160 : 160, y: -90 }}
        animate={{ opacity: intensity * 4, x: 0, y: 0 }}
        transition={{ duration: 1.8, ease: [0.32, 0.72, 0, 1], delay: 0.25 }}
      />
      <motion.span
        className="absolute -top-[40%] h-[120%] w-[60%] blur-[60px]"
        style={{
          [left ? "left" : "right"]: "2%",
          rotate: left ? -26 : 26,
          background: `radial-gradient(ellipse 45% 12% at 50% 50%, ${color} 0%, transparent 70%)`,
        }}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: intensity * 2 }}
        transition={{ duration: 2.4, ease: "easeOut", delay: 0.6 }}
      />
    </div>
  );
}

export { Spotlight };
