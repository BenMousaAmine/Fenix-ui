import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type AuroraProps = ComponentProps<"div"> & {
  colors?: string[];
  duration?: number;
};

const defaultColors = ["var(--fenix-blue-9)", "var(--chart-2)", "var(--chart-4)", "var(--fenix-blue-7)", "var(--chart-2)"];

function Aurora({ className, colors = defaultColors, duration = 60, children, ...props }: AuroraProps) {
  const bands = colors.map((color, index) => `${color} ${10 + index * 5}%`).join(", ");
  const stripes = "repeating-linear-gradient(100deg, var(--background) 0%, var(--background) 7%, transparent 10%, transparent 12%, var(--background) 16%)";
  const mask = "radial-gradient(ellipse at 100% 0%, #000 10%, transparent 70%)";
  return (
    <div data-slot="aurora" className={cn("relative isolate overflow-hidden bg-background", className)} {...props}>
      <div
        aria-hidden="true"
        data-fenix-motion
        className="pointer-events-none absolute -inset-[10px] -z-10 opacity-70 blur-[10px] will-change-transform [animation:fenix-aurora_var(--aurora-duration)_linear_infinite] dark:opacity-75"
        style={{
          "--aurora-duration": `${duration}s`,
          backgroundImage: `${stripes}, repeating-linear-gradient(100deg, ${bands})`,
          backgroundSize: "300% 200%",
          backgroundPosition: "50% 50%, 50% 50%",
          maskImage: mask,
          WebkitMaskImage: mask,
        } as React.CSSProperties}
      />
      {children}
    </div>
  );
}

export { Aurora };
