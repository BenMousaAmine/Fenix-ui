import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type MeteorsProps = {
  count?: number;
  angle?: number;
  className?: string;
  color?: string;
};

function Meteors({ count = 18, angle = 215, className, color = "var(--foreground)" }: MeteorsProps) {
  return (
    <div aria-hidden="true" data-slot="meteors" data-fenix-motion className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      {Array.from({ length: count }, (_, index) => {
        const left = (index * 37) % 100;
        const delay = ((index * 53) % 70) / 10;
        const duration = 3 + ((index * 29) % 50) / 10;
        return (
          <span
            key={index}
            className="absolute top-[-5%] size-0.5 rounded-full [animation:fenix-meteor_var(--meteor-duration)_linear_infinite]"
            style={
              {
                left: `${left}%`,
                background: color,
                boxShadow: `0 0 0 1px color-mix(in oklch, ${color} 10%, transparent)`,
                "--meteor-angle": `${angle}deg`,
                "--meteor-duration": `${duration}s`,
                animationDelay: `${delay}s`,
              } as CSSProperties
            }
          >
            <span className="absolute top-1/2 h-px w-20 -translate-y-1/2" style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
          </span>
        );
      })}
    </div>
  );
}

export { Meteors };
