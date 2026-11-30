"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { DeviceScreen, useTilt } from "@/registry/fenix-ui/blocks/device-screen";

type PhoneMockupProps = {
  children: ReactNode;
  screenWidth?: number;
  interactive?: boolean;
  tilt?: boolean;
  label?: string;
  className?: string;
};

function PhoneMockup({ children, screenWidth = 390, interactive = false, tilt = true, label = "Anteprima su telefono", className }: PhoneMockupProps) {
  const motionTilt = useTilt(tilt ? 8 : 0);
  return (
    <figure aria-label={label} className={cn("relative mx-auto w-full max-w-[20rem] [perspective:1600px]", className)} onPointerMove={motionTilt.onPointerMove} onPointerLeave={motionTilt.onPointerLeave}>
      <motion.div style={{ rotateX: motionTilt.rotateX, rotateY: motionTilt.rotateY }} className="relative rounded-[18%/8.4%] bg-[#0b0c10] p-[3.4%] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] ring-1 ring-white/15">
        <span aria-hidden="true" className="absolute -left-[1.2%] top-[22%] h-[6%] w-[1.2%] rounded-l-full bg-[#2a2d33]" />
        <span aria-hidden="true" className="absolute -left-[1.2%] top-[31%] h-[10%] w-[1.2%] rounded-l-full bg-[#2a2d33]" />
        <span aria-hidden="true" className="absolute -right-[1.2%] top-[27%] h-[14%] w-[1.2%] rounded-r-full bg-[#2a2d33]" />
        <div className="relative overflow-hidden rounded-[15%/7%] bg-background">
          <span aria-hidden="true" className="absolute left-1/2 top-[1.6%] z-10 h-[3.6%] w-[31%] -translate-x-1/2 rounded-full bg-black" />
          <DeviceScreen width={screenWidth} height={Math.round(screenWidth * 2.164)} interactive={interactive}>
            {children}
          </DeviceScreen>
        </div>
      </motion.div>
    </figure>
  );
}

export { PhoneMockup };
