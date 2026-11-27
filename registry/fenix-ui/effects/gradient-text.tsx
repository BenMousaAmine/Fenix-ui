import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type GradientTextProps = ComponentProps<"span"> & {
  colors?: string[];
  animated?: boolean;
  duration?: number;
};

const defaultColors = ["var(--fenix-blue-9)", "var(--chart-4)", "var(--chart-2)", "var(--fenix-blue-9)"];

function GradientText({ className, colors = defaultColors, animated = true, duration = 6, style, ...props }: GradientTextProps) {
  return (
    <span
      data-slot="gradient-text"
      data-fenix-motion={animated || undefined}
      className={cn("bg-clip-text text-transparent [-webkit-background-clip:text]", animated && "[animation:fenix-gradient-pan_var(--gradient-text-duration)_linear_infinite]", className)}
      style={{ backgroundImage: `linear-gradient(90deg, ${colors.join(", ")})`, backgroundSize: animated ? "200% auto" : "100% auto", ["--gradient-text-duration" as string]: `${duration}s`, ...style }}
      {...props}
    />
  );
}

export { GradientText };
