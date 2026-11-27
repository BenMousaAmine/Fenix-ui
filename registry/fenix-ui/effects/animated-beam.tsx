"use client";

import { useEffect, useId, useState, type RefObject } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type AnimatedBeamProps = {
  containerRef: RefObject<HTMLElement | null>;
  fromRef: RefObject<HTMLElement | null>;
  toRef: RefObject<HTMLElement | null>;
  curvature?: number;
  reverse?: boolean;
  duration?: number;
  delay?: number;
  className?: string;
  colorStart?: string;
  colorEnd?: string;
};

function AnimatedBeam({
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 4,
  delay = 0,
  className,
  colorStart = "var(--primary)",
  colorEnd = "var(--chart-4)",
}: AnimatedBeamProps) {
  const id = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const [path, setPath] = useState("");
  const [box, setBox] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const update = () => {
      const container = containerRef.current;
      const from = fromRef.current;
      const to = toRef.current;
      if (!container || !from || !to) return;
      const c = container.getBoundingClientRect();
      const a = from.getBoundingClientRect();
      const b = to.getBoundingClientRect();
      const startX = a.left - c.left + a.width / 2;
      const startY = a.top - c.top + a.height / 2;
      const endX = b.left - c.left + b.width / 2;
      const endY = b.top - c.top + b.height / 2;
      const controlY = (startY + endY) / 2 - curvature;
      setBox({ width: c.width, height: c.height });
      setPath(`M ${startX},${startY} Q ${(startX + endX) / 2},${controlY} ${endX},${endY}`);
    };
    update();
    const observer = new ResizeObserver(update);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [containerRef, fromRef, toRef, curvature]);

  const from: [string, string] = reverse ? ["90%", "100%"] : ["-10%", "0%"];
  const to: [string, string] = reverse ? ["-10%", "0%"] : ["100%", "110%"];

  return (
    <svg aria-hidden="true" data-slot="animated-beam" width={box.width} height={box.height} viewBox={`0 0 ${box.width} ${box.height}`} className={cn("pointer-events-none absolute left-0 top-0", className)} fill="none">
      <path d={path} stroke="var(--border)" strokeWidth={2} strokeLinecap="round" />
      <path d={path} stroke={`url(#beam-${id})`} strokeWidth={2} strokeLinecap="round" />
      <defs>
        <motion.linearGradient
          id={`beam-${id}`}
          gradientUnits="userSpaceOnUse"
          initial={{ x1: from[0], x2: from[1], y1: "0%", y2: "0%" }}
          animate={reduce ? undefined : { x1: [from[0], to[0]], x2: [from[1], to[1]] }}
          transition={{ duration, delay, ease: [0.16, 1, 0.3, 1], repeat: Infinity, repeatDelay: 0.4 }}
        >
          <stop stopColor={colorStart} stopOpacity="0" />
          <stop stopColor={colorStart} />
          <stop offset="32.5%" stopColor={colorEnd} />
          <stop offset="100%" stopColor={colorEnd} stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  );
}

export { AnimatedBeam };
