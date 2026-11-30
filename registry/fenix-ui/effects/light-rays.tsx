"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type LightRaysProps = {
  count?: number;
  color?: string;
  className?: string;
};

function LightRays({ count = 7, color = "color-mix(in oklch, var(--fenix-blue-7) 70%, white)", className }: LightRaysProps) {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden="true" data-slot="light-rays" className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,black,transparent_90%)]", className)}>
      {Array.from({ length: count }, (_, index) => {
        const spread = (index - (count - 1) / 2) * (60 / count);
        const width = 70 + ((index * 37) % 60);
        return (
          <motion.span
            key={index}
            className="absolute left-1/2 top-[-12%] h-[130%] origin-top blur-[22px]"
            style={{ width, marginLeft: -width / 2, background: `linear-gradient(to bottom, ${color}, transparent 80%)`, opacity: 0.18 + ((index * 13) % 10) / 40 }}
            initial={{ rotate: spread }}
            animate={reduce ? { rotate: spread } : { rotate: [spread - 4, spread + 4, spread - 4], opacity: [0.2, 0.45, 0.2] }}
            transition={reduce ? { duration: 0 } : { duration: 7 + (index % 4) * 1.6, repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }}
          />
        );
      })}
    </div>
  );
}

export { LightRays };
