import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/utils";

type GradientBorderProps = ComponentProps<"div"> & {
  colors?: string[];
  width?: number;
  duration?: number;
  trigger?: "always" | "hover";
  innerClassName?: string;
};

const defaultColors = ["var(--primary)", "var(--chart-4)", "var(--chart-2)"];

function GradientBorder({ className, innerClassName, colors = defaultColors, width = 1.5, duration = 4, trigger = "always", children, style, ...props }: GradientBorderProps) {
  const stops = [...colors, colors[0] ?? "var(--primary)"].join(", ");
  return (
    <div
      data-slot="gradient-border"
      data-trigger={trigger}
      data-fenix-motion
      className={cn(
        "group/gradient-border relative rounded-2xl [animation:fenix-rotate-angle_var(--gradient-border-duration)_linear_infinite] data-[trigger=hover]:[animation-play-state:paused] data-[trigger=hover]:hover:[animation-play-state:running]",
        className,
      )}
      style={{ padding: width, "--gradient-border-duration": `${duration}s`, background: `conic-gradient(from var(--fenix-angle), ${stops})`, ...style } as CSSProperties}
      {...props}
    >
      <div className={cn("relative h-full rounded-[inherit] bg-card", innerClassName)}>{children}</div>
    </div>
  );
}

export { GradientBorder };
