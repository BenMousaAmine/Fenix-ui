"use client";

import { useRef, type ComponentProps } from "react";
import { GodRays, GrainGradient, LiquidMetal, MeshGradient, Metaballs, NeuroNoise, SmokeRing, Swirl, Voronoi, Warp, Water, Waves } from "@paper-design/shaders-react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type ShaderKind =
  | "mesh"
  | "grain-wave"
  | "grain-blob"
  | "grain-sphere"
  | "warp"
  | "swirl"
  | "metaballs"
  | "god-rays"
  | "liquid-metal"
  | "smoke-ring"
  | "voronoi"
  | "waves"
  | "neuro-noise"
  | "water";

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
        ) : shader.startsWith("grain") ? (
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
        ) : (
          <ExtraShader shader={shader} colors={colors} background={background} speed={activeSpeed} />
        )}
      </div>
      {children}
    </div>
  );
}

function ExtraShader({ shader, colors, background, speed }: { shader: ShaderKind; colors: string[]; background: string; speed: number }) {
  const style = { position: "absolute", inset: 0, width: "100%", height: "100%" } as const;
  const [first = "#2b6bff", second = "#7c5cff", third = "#22b8cf"] = colors;
  switch (shader) {
    case "warp":
      return <Warp colors={colors} proportion={0.45} softness={1} distortion={0.25} swirl={0.8} swirlIterations={10} shape="checks" shapeScale={0.1} speed={speed} style={style} />;
    case "swirl":
      return <Swirl colors={colors} colorBack={background} bandCount={4} twist={0.1} center={0.2} proportion={0.5} softness={0} noiseFrequency={0.4} noise={0.2} speed={speed} style={style} />;
    case "metaballs":
      return <Metaballs colors={colors} colorBack={background} count={10} size={0.83} speed={speed} style={style} />;
    case "god-rays":
      return <GodRays colors={colors} colorBack={background} colorBloom={first} spotty={0.28} midSize={0.2} midIntensity={0.4} density={0.3} intensity={0.8} bloom={0.4} speed={speed} style={style} />;
    case "liquid-metal":
      return <LiquidMetal colorBack={background} colorTint={first} repetition={2} shiftRed={0.3} shiftBlue={0.3} contour={0.4} softness={0.1} distortion={0.07} angle={70} shape="metaballs" scale={1.6} speed={speed} style={style} />;
    case "smoke-ring":
      return <SmokeRing colors={colors} colorBack={background} noiseScale={3} thickness={0.65} radius={0.25} innerShape={0.7} noiseIterations={8} speed={speed} style={style} />;
    case "voronoi":
      return <Voronoi colors={colors} stepsPerColor={3} colorGap={background} colorGlow={second} distortion={0.4} gap={0.04} glow={0} speed={speed} style={style} />;
    case "waves":
      return <Waves colorFront={first} colorBack={background} rotation={0} shape={0} frequency={0.5} amplitude={0.5} spacing={1.2} proportion={0.1} softness={0} style={style} />;
    case "neuro-noise":
      return <NeuroNoise colorFront={third} colorMid={first} colorBack={background} brightness={0.05} contrast={0.3} speed={speed} style={style} />;
    case "water":
      return <Water colorBack={background} colorHighlight="#ffffff" highlights={0.07} layering={0.5} edges={0.8} caustic={0.1} waves={0.3} size={1} speed={speed} style={style} />;
    default:
      return null;
  }
}

export { ShaderBackground };
export type { ShaderKind };
