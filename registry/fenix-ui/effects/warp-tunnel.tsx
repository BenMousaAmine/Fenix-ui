import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type WarpTunnelProps = {
  children?: ReactNode;
  depth?: number;
  size?: number;
  color?: string;
  speed?: number;
  className?: string;
};

const walls = [
  { side: "top", transform: "rotateX(-90deg)", origin: "50% 0%", box: "inset-x-0 top-0" },
  { side: "bottom", transform: "rotateX(90deg)", origin: "50% 100%", box: "inset-x-0 bottom-0" },
  { side: "left", transform: "rotateY(90deg)", origin: "0% 50%", box: "inset-y-0 left-0" },
  { side: "right", transform: "rotateY(-90deg)", origin: "100% 50%", box: "inset-y-0 right-0" },
] as const;

function WarpTunnel({ children, depth = 900, size = 44, color = "color-mix(in oklch, var(--primary) 55%, transparent)", speed = 2.2, className }: WarpTunnelProps) {
  const grid = `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`;
  return (
    <div data-slot="warp-tunnel" className={cn("relative isolate overflow-hidden", className)}>
      <div aria-hidden="true" className="absolute inset-0 -z-10 [perspective:220px] [mask-image:radial-gradient(circle_at_center,transparent_12%,black_60%)]">
        <div className="absolute inset-0 [transform-style:preserve-3d]">
          {walls.map((wall) => (
            <div
              key={wall.side}
              data-fenix-motion
              className={cn("absolute", wall.box)}
              style={
                {
                  "--grid-size": `${size}px`,
                  width: wall.side === "left" || wall.side === "right" ? depth : undefined,
                  height: wall.side === "top" || wall.side === "bottom" ? depth : undefined,
                  transform: wall.transform,
                  transformOrigin: wall.origin,
                  backgroundImage: grid,
                  backgroundSize: `${size}px ${size}px`,
                  animation: `fenix-grid-scroll ${speed}s linear infinite`,
                  animationDirection: wall.side === "bottom" || wall.side === "right" ? "normal" : "reverse",
                } as CSSProperties
              }
            />
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}

export { WarpTunnel };
