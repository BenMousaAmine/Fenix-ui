"use client";

import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";

type FlipCardProps = {
  front: ReactNode;
  back: ReactNode;
  trigger?: "hover" | "click";
  className?: string;
  faceClassName?: string;
  label?: string;
};

function FlipCard({ front, back, trigger = "click", className, faceClassName, label = "Gira la card" }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);
  const faces = (
    <motion.div className="relative size-full rounded-[inherit] transform-3d" animate={{ rotateY: flipped ? 180 : 0 }} transition={spring.smooth}>
      <div className={cn("absolute inset-0 overflow-hidden rounded-[inherit] border border-border bg-card backface-hidden", faceClassName)}>{front}</div>
      <div className={cn("absolute inset-0 overflow-hidden rounded-[inherit] border border-border bg-card rotate-y-180 backface-hidden", faceClassName)} aria-hidden={!flipped}>
        {back}
      </div>
    </motion.div>
  );

  if (trigger === "hover") {
    return (
      <div
        data-slot="flip-card"
        className={cn("relative rounded-2xl perspective-[1200px]", className)}
        onPointerEnter={() => setFlipped(true)}
        onPointerLeave={() => setFlipped(false)}
        onFocus={() => setFlipped(true)}
        onBlur={() => setFlipped(false)}
      >
        {faces}
      </div>
    );
  }

  return (
    <button
      type="button"
      data-slot="flip-card"
      aria-pressed={flipped}
      aria-label={label}
      onClick={() => setFlipped((value) => !value)}
      className={cn("relative block rounded-2xl text-left outline-none perspective-[1200px] focus-visible:ring-3 focus-visible:ring-ring/50", className)}
    >
      {faces}
    </button>
  );
}

export { FlipCard };
