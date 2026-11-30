"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { DeviceScreen } from "@/registry/fenix-ui/blocks/device-screen";

type LaptopScrollProps = {
  children: ReactNode;
  title?: ReactNode;
  screenWidth?: number;
  className?: string;
};

function LaptopScroll({ children, title, screenWidth = 1280, className }: LaptopScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const physics = { stiffness: 160, damping: 26 };
  const lid = useSpring(useTransform(scrollYProgress, [0, 0.55], [-88, 0]), physics);
  const scale = useSpring(useTransform(scrollYProgress, [0, 0.55], [0.82, 1]), physics);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.25], [0, -40]);

  return (
    <div ref={ref} data-slot="laptop-scroll" className={cn("relative", reduce ? "py-16" : "h-[220vh]", className)}>
      <div className={cn("flex flex-col items-center justify-center gap-10 overflow-hidden px-[var(--fenix-gutter)]", reduce ? "" : "sticky top-0 h-svh")}>
        {title && (
          <motion.div style={reduce ? undefined : { opacity: titleOpacity, y: titleY }} className="text-center">
            {title}
          </motion.div>
        )}
        <motion.div style={reduce ? undefined : { scale }} className="w-full max-w-4xl [perspective:1800px]">
          <motion.div
            style={reduce ? undefined : { rotateX: lid }}
            className="relative mx-auto w-[86%] origin-bottom rounded-t-[clamp(0.75rem,2vw,1.5rem)] bg-[#0b0c10] p-[1.4%] pb-[2.2%] shadow-[0_30px_80px_-30px_rgb(0_0_0/0.55)] ring-1 ring-white/10"
          >
            <DeviceScreen width={screenWidth} height={Math.round(screenWidth * 0.625)} className="rounded-[0.35rem] bg-background">
              {children}
            </DeviceScreen>
          </motion.div>
          <div aria-hidden="true" className="relative mx-auto h-[clamp(0.6rem,1.6vw,1.1rem)] w-full rounded-b-[1.2rem] rounded-t-[0.2rem] bg-linear-to-b from-[#e4e6ea] via-[#c4c8cf] to-[#8d929b] shadow-[0_18px_30px_-16px_rgb(0_0_0/0.5)] dark:from-[#4a4e56] dark:via-[#2d3036] dark:to-[#1a1c20]">
            <span className="absolute left-1/2 top-0 h-1/2 w-[14%] -translate-x-1/2 rounded-b-lg bg-black/15 dark:bg-black/30" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export { LaptopScroll };
