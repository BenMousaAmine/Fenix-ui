"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { DeviceScreen, useTilt } from "@/registry/fenix-ui/blocks/device-screen";

type LaptopMockupProps = {
  children: ReactNode;
  screenWidth?: number;
  interactive?: boolean;
  tilt?: boolean;
  label?: string;
  className?: string;
};

function LaptopMockup({ children, screenWidth = 1280, interactive = false, tilt = true, label = "Anteprima su laptop", className }: LaptopMockupProps) {
  const motionTilt = useTilt(tilt ? 5 : 0);
  return (
    <figure aria-label={label} className={cn("relative w-full [perspective:2200px]", className)} onPointerMove={motionTilt.onPointerMove} onPointerLeave={motionTilt.onPointerLeave}>
      <motion.div style={{ rotateX: motionTilt.rotateX, rotateY: motionTilt.rotateY }} className="relative [transform-style:preserve-3d]">
        <div className="relative mx-auto w-[86%] rounded-t-[clamp(0.75rem,2vw,1.5rem)] bg-[#0b0c10] p-[1.4%] pb-[2.2%] shadow-[0_30px_80px_-30px_rgb(0_0_0/0.55)] ring-1 ring-white/10">
          <span aria-hidden="true" className="absolute left-1/2 top-[0.6%] size-[0.5%] min-h-1 min-w-1 -translate-x-1/2 rounded-full bg-[#1f2633] ring-1 ring-white/10" />
          <DeviceScreen width={screenWidth} height={Math.round(screenWidth * 0.625)} interactive={interactive} className="rounded-[0.35rem] bg-background">
            {children}
          </DeviceScreen>
        </div>
        <div aria-hidden="true" className="relative mx-auto h-[clamp(0.6rem,1.6vw,1.1rem)] w-full rounded-b-[1.2rem] rounded-t-[0.2rem] bg-linear-to-b from-[#e4e6ea] via-[#c4c8cf] to-[#8d929b] shadow-[0_18px_30px_-16px_rgb(0_0_0/0.5)] dark:from-[#4a4e56] dark:via-[#2d3036] dark:to-[#1a1c20]">
          <span className="absolute left-1/2 top-0 h-1/2 w-[14%] -translate-x-1/2 rounded-b-lg bg-black/15 dark:bg-black/30" />
        </div>
      </motion.div>
    </figure>
  );
}

export { LaptopMockup };
