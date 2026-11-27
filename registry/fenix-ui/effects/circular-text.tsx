import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type CircularTextProps = {
  text: string;
  size?: number;
  duration?: number;
  reverse?: boolean;
  className?: string;
  children?: ReactNode;
};

function CircularText({ text, size = 160, duration = 18, reverse = false, className, children }: CircularTextProps) {
  const id = useId().replace(/:/g, "");
  return (
    <div data-slot="circular-text" className={cn("relative grid place-items-center", className)} style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 100 100"
        aria-label={text}
        role="img"
        data-fenix-motion
        className={cn("absolute inset-0 size-full [animation:fenix-spin_var(--circular-duration)_linear_infinite]", reverse && "[animation-direction:reverse]")}
        style={{ ["--circular-duration" as string]: `${duration}s` }}
      >
        <defs>
          <path id={`circle-${id}`} d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-current font-mono text-[9.5px] font-medium uppercase tracking-[0.32em]">
          <textPath href={`#circle-${id}`}>{text}</textPath>
        </text>
      </svg>
      {children}
    </div>
  );
}

export { CircularText };
