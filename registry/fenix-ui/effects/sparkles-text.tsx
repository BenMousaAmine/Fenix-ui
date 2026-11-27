import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SparklesTextProps = {
  children: ReactNode;
  count?: number;
  colors?: string[];
  className?: string;
};

const defaultColors = ["var(--fenix-blue-9)", "var(--chart-3)", "var(--chart-4)"];

function SparklesText({ children, count = 9, colors = defaultColors, className }: SparklesTextProps) {
  return (
    <span data-slot="sparkles-text" className={cn("relative inline-block", className)}>
      <span aria-hidden="true" data-fenix-motion className="pointer-events-none absolute -inset-[0.4em]">
        {Array.from({ length: count }, (_, index) => {
          const left = (index * 41 + 7) % 100;
          const top = (index * 67 + 13) % 100;
          const size = 0.32 + ((index * 17) % 30) / 100;
          return (
            <svg
              key={index}
              viewBox="0 0 24 24"
              className="absolute [animation:fenix-twinkle_var(--twinkle-duration)_ease-in-out_infinite]"
              style={
                {
                  left: `${left}%`,
                  top: `${top}%`,
                  width: `${size}em`,
                  height: `${size}em`,
                  color: colors[index % colors.length],
                  animationDelay: `${(index * 0.37) % 2}s`,
                  "--twinkle-duration": `${1.6 + (index % 4) * 0.4}s`,
                } as CSSProperties
              }
            >
              <path fill="currentColor" d="M12 0 C12.6 6.5 17.5 11.4 24 12 C17.5 12.6 12.6 17.5 12 24 C11.4 17.5 6.5 12.6 0 12 C6.5 11.4 11.4 6.5 12 0 Z" />
            </svg>
          );
        })}
      </span>
      <span className="relative">{children}</span>
    </span>
  );
}

export { SparklesText };
