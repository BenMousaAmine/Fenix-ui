import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type BorderBeamProps = {
  className?: string;
  color?: string;
  arc?: number;
  width?: number;
  duration?: number;
  reverse?: boolean;
};

function BorderBeam({ className, color = "var(--primary)", arc = 70, width = 1.5, duration = 6, reverse = false }: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      data-slot="border-beam"
      data-fenix-motion
      className={cn("pointer-events-none absolute inset-0 rounded-[inherit] [animation:fenix-rotate-angle_var(--beam-duration)_linear_infinite]", reverse && "[animation-direction:reverse]", className)}
      style={
        {
          "--beam-duration": `${duration}s`,
          padding: width,
          background: `conic-gradient(from var(--fenix-angle), transparent 0deg ${360 - arc}deg, ${color} 360deg)`,
          mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
        } as CSSProperties
      }
    />
  );
}

export { BorderBeam };
