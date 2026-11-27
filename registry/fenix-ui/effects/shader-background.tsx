"use client";

import { useRef, type ComponentProps } from "react";
import { GrainGradient, MeshGradient } from "@paper-design/shaders-react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type ShaderKind = "mesh" | "grain-wave" | "grain-blob" | "grain-sphere";

type ShaderBackgroundProps = ComponentProps<"div"> & {
  shader?: ShaderKind;
  colors?: string[];
  background?: string;
  speed?: number;
};

const defaultColors = ["#2b6bff", "#7c5cff", "#22b8cf", "#f06595"];

function ShaderBackground({ className, shader = "mesh", colors = defaultColors, background = "#0b1020", speed = 0.6, children, ...props }: ShaderBackgroundProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.05 });
  const reduce = useReducedMotion();
  const activeSpeed = inView && !reduce ? speed : 0;
  const poster = `radial-gradient(at 20% 20%, ${colors[0] ?? background}, transparent 60%), radial-gradient(at 80% 30%, ${colors[1] ?? background}, transparent 55%), radial-gradient(at 50% 90%, ${colors[2] ?? background}, transparent 60%), ${background}`;
  const shaderStyle = { position: "absolute", inset: 0, width: "100%", height: "100%" } as const;
  return (
    <div ref={ref} data-slot="shader-background" className={cn("relative isolate overflow-hidden", className)} style={{ background: poster }} {...props}>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {shader === "mesh" ? (
          <MeshGradient colors={colors} distortion={0.8} swirl={0.35} grainOverlay={0.08} speed={activeSpeed} style={shaderStyle} />
        ) : (
          <GrainGradient
            colors={colors}
            colorBack={background}
            softness={0.7}
            intensity={0.45}
            noise={0.25}
            shape={shader === "grain-wave" ? "wave" : shader === "grain-blob" ? "blob" : "sphere"}
            speed={activeSpeed}
            style={shaderStyle}
          />
        )}
      </div>
      {children}
    </div>
  );
}

export { ShaderBackground };
