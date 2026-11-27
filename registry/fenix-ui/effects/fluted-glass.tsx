"use client";

import { useRef, type ComponentProps } from "react";
import { FlutedGlass as FlutedGlassShader } from "@paper-design/shaders-react";
import { useInView } from "motion/react";
import { cn } from "@/lib/utils";

type FlutedGlassProps = ComponentProps<"div"> & {
  image: string;
  size?: number;
  distortion?: number;
  angle?: number;
  shape?: "lines" | "linesIrregular" | "wave" | "zigzag" | "pattern";
};

function FlutedGlass({ className, image, size = 0.5, distortion = 0.5, angle = 0, shape = "lines", children, ...props }: FlutedGlassProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.05, once: true });
  return (
    <div ref={ref} data-slot="fluted-glass" className={cn("relative isolate overflow-hidden bg-muted", className)} {...props}>
      {inView && (
        <FlutedGlassShader
          aria-hidden="true"
          image={image}
          size={size}
          distortion={distortion}
          angle={angle}
          shape={shape}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: -1 }}
        />
      )}
      {children}
    </div>
  );
}

export { FlutedGlass };
