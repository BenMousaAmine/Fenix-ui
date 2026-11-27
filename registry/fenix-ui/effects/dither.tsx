"use client";

import { useRef, type ComponentProps } from "react";
import { Dithering } from "@paper-design/shaders-react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type DitherShape = "simplex" | "warp" | "dots" | "wave" | "ripple" | "swirl" | "sphere";
type DitherType = "random" | "2x2" | "4x4" | "8x8";

type DitherProps = ComponentProps<"div"> & {
  shape?: DitherShape;
  type?: DitherType;
  colorBack?: string;
  colorFront?: string;
  size?: number;
  speed?: number;
};

function Dither({ className, shape = "warp", type = "4x4", colorBack = "#0b1020", colorFront = "#2b6bff", size = 2, speed = 0.6, children, ...props }: DitherProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.05 });
  const reduce = useReducedMotion();
  return (
    <div ref={ref} data-slot="dither" className={cn("relative isolate overflow-hidden", className)} style={{ background: colorBack }} {...props}>
      <Dithering
        aria-hidden="true"
        shape={shape}
        type={type}
        colorBack={colorBack}
        colorFront={colorFront}
        size={size}
        speed={inView && !reduce ? speed : 0}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: -1 }}
      />
      {children}
    </div>
  );
}

export { Dither };
