"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

type HorizontalScrollProps = {
  children: ReactNode;
  className?: string;
  trackClassName?: string;
};

function HorizontalScroll({ children, className, trackClassName }: HorizontalScrollProps) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  useEffect(() => {
    const measure = () => {
      if (!track.current || !section.current) return;
      setDistance(Math.max(0, track.current.scrollWidth - section.current.clientWidth));
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (track.current) observer.observe(track.current);
    return () => observer.disconnect();
  }, []);

  if (reduce) {
    return (
      <div data-slot="horizontal-scroll" className={cn("overflow-x-auto", className)}>
        <div className={cn("flex w-max gap-6", trackClassName)}>{children}</div>
      </div>
    );
  }

  return (
    <div ref={section} data-slot="horizontal-scroll" className={cn("relative", className)} style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className={cn("flex w-max gap-6 will-change-transform", trackClassName)}>
          {children}
        </motion.div>
      </div>
    </div>
  );
}

export { HorizontalScroll };
