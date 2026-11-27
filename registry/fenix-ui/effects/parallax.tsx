"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

type ParallaxProps = {
  children: ReactNode;
  speed?: number;
  className?: string;
};

function Parallax({ children, speed = 0.3, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * 100}%`, `${-speed * 100}%`]);
  return (
    <div ref={ref} data-slot="parallax" className={cn("relative", className)}>
      <motion.div style={reduce ? undefined : { y }} className="size-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

type ParallaxImageProps = {
  src: string;
  alt: string;
  speed?: number;
  className?: string;
};

function ParallaxImage({ src, alt, speed = 0.18, className }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-speed * 100}%`, `${speed * 100}%`]);
  return (
    <div ref={ref} data-slot="parallax-image" className={cn("relative overflow-hidden", className)}>
      <motion.img src={src} alt={alt} style={reduce ? undefined : { y, scale: 1 + speed * 2 }} className="size-full object-cover" />
    </div>
  );
}

export { Parallax, ParallaxImage };
