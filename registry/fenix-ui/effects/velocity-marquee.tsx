"use client";

import { useRef, type ReactNode } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { cn } from "@/lib/utils";

type VelocityRowProps = {
  children: ReactNode;
  baseVelocity: number;
};

function wrap(min: number, max: number, value: number): number {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

function VelocityRow({ children, baseVelocity }: VelocityRowProps) {
  const position = useMotionValue(0);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(position, (value) => `${wrap(-25, 0, value)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = direction.current * baseVelocity * (delta / 1000);
    const boost = factor.get();
    if (boost < 0) direction.current = -1;
    else if (boost > 0) direction.current = 1;
    move += direction.current * move * boost;
    position.set(position.get() + move);
  });

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div className="flex shrink-0 gap-10 pr-10" style={{ x }}>
        {Array.from({ length: 4 }, (_, index) => (
          <span key={index} aria-hidden={index > 0 || undefined} className="shrink-0">
            {children}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

type VelocityMarqueeProps = {
  rows: ReadonlyArray<ReactNode>;
  velocity?: number;
  className?: string;
};

function VelocityMarquee({ rows, velocity = 3, className }: VelocityMarqueeProps) {
  return (
    <div data-slot="velocity-marquee" className={cn("flex flex-col gap-2 text-display-sm font-semibold tracking-tight", className)}>
      {rows.map((row, index) => (
        <VelocityRow key={index} baseVelocity={index % 2 ? -velocity : velocity}>
          {row}
        </VelocityRow>
      ))}
    </div>
  );
}

export { VelocityMarquee };
