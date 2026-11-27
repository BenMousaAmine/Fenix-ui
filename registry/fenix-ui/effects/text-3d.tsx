"use client";

import { useRef, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";
import { springSpecs, toPhysics } from "@/registry/fenix-ui/lib/motion";

type Text3DProps = {
  text: string;
  depth?: number;
  color?: string;
  className?: string;
};

const tilt = toPhysics(springSpecs.smooth);

function Text3D({ text, depth = 10, color = "var(--fenix-blue-11)", className }: Text3DProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const rotateX = useSpring(useMotionValue(12), tilt);
  const rotateY = useSpring(useMotionValue(-12), tilt);
  const shadow = Array.from({ length: depth }, (_, index) => `${index + 1}px ${index + 1}px 0 color-mix(in oklch, ${color} ${100 - index * 6}%, black)`).join(", ");

  const onMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 30);
    rotateX.set((0.5 - (event.clientY - rect.top) / rect.height) * 24);
  };

  return (
    <span ref={ref} data-slot="text-3d" onPointerMove={onMove} className={cn("inline-block perspective-[700px]", className)}>
      <motion.span className="inline-block font-bold tracking-tight" style={{ rotateX, rotateY, textShadow: shadow }}>
        {text}
      </motion.span>
    </span>
  );
}

export { Text3D };
