import { cn } from "@/lib/utils";

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

type GrainProps = {
  className?: string;
  opacity?: number;
  blend?: "overlay" | "soft-light" | "multiply" | "normal";
};

function Grain({ className, opacity = 0.12, blend = "overlay" }: GrainProps) {
  return (
    <div
      aria-hidden="true"
      data-slot="grain"
      className={cn("pointer-events-none absolute inset-0 z-10", className)}
      style={{ backgroundImage: NOISE, opacity, mixBlendMode: blend }}
    />
  );
}

export { Grain };
