import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/utils";

type MeshGradientProps = ComponentProps<"div"> & {
  colors?: string[];
  duration?: number;
  blur?: number;
};

const defaultColors = ["var(--fenix-blue-9)", "var(--chart-4)", "var(--chart-2)", "var(--chart-3)"];

const blobs = [
  { left: "-10%", top: "-20%", size: "70%", dx: "10%", dy: "8%" },
  { left: "45%", top: "-10%", size: "60%", dx: "-12%", dy: "10%" },
  { left: "10%", top: "40%", size: "65%", dx: "8%", dy: "-10%" },
  { left: "55%", top: "45%", size: "55%", dx: "-8%", dy: "-6%" },
];

function MeshGradient({ className, colors = defaultColors, duration = 22, blur = 64, children, ...props }: MeshGradientProps) {
  return (
    <div data-slot="mesh-gradient" className={cn("relative isolate overflow-hidden", className)} {...props}>
      <div aria-hidden="true" data-fenix-motion className="absolute inset-0 -z-10" style={{ filter: `blur(${blur}px) saturate(1.2)` }}>
        {blobs.map((blob, index) => (
          <div
            key={index}
            className="absolute aspect-square rounded-full [animation:fenix-drift_var(--drift-duration)_ease-in-out_infinite]"
            style={
              {
                left: blob.left,
                top: blob.top,
                width: blob.size,
                background: colors[index % colors.length],
                "--drift-x": blob.dx,
                "--drift-y": blob.dy,
                "--drift-duration": `${duration + index * 4}s`,
                animationDelay: `${index * -3}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      {children}
    </div>
  );
}

export { MeshGradient };
