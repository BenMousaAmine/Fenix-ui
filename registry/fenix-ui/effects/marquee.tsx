import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: ReactNode;
  reverse?: boolean;
  vertical?: boolean;
  pauseOnHover?: boolean;
  fade?: boolean;
  duration?: number;
  gap?: string;
  repeat?: number;
  className?: string;
  label?: string;
};

function Marquee({ children, reverse = false, vertical = false, pauseOnHover = true, fade = true, duration = 30, gap = "1rem", repeat = 2, className, label }: MarqueeProps) {
  const mask = vertical
    ? "linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent)"
    : "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)";
  return (
    <div
      data-slot="marquee"
      role={label ? "region" : undefined}
      aria-label={label}
      className={cn("group/marquee flex overflow-hidden", vertical ? "flex-col" : "flex-row", className)}
      style={{ "--marquee-gap": gap, "--marquee-duration": `${duration}s`, gap, maskImage: fade ? mask : undefined, WebkitMaskImage: fade ? mask : undefined } as CSSProperties}
    >
      {Array.from({ length: repeat }, (_, index) => (
        <div
          key={index}
          aria-hidden={index > 0 || undefined}
          data-fenix-motion
          className={cn(
            "flex shrink-0 justify-around gap-(--marquee-gap)",
            vertical ? "flex-col [animation:fenix-marquee-y_var(--marquee-duration)_linear_infinite]" : "flex-row [animation:fenix-marquee-x_var(--marquee-duration)_linear_infinite]",
            reverse && "[animation-direction:reverse]",
            pauseOnHover && "group-hover/marquee:[animation-play-state:paused]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}

export { Marquee };
