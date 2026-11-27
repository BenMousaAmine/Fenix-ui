import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ShimmerTextProps = ComponentProps<"span"> & {
  duration?: number;
};

function ShimmerText({ className, duration = 2, style, ...props }: ShimmerTextProps) {
  return (
    <span
      data-slot="shimmer-text"
      data-fenix-motion
      className={cn("inline-block bg-clip-text text-transparent [-webkit-background-clip:text] [animation:fenix-text-shimmer_var(--shimmer-duration)_linear_infinite]", className)}
      style={{
        backgroundImage: "linear-gradient(90deg, var(--muted-foreground) 0%, var(--muted-foreground) 40%, var(--foreground) 50%, var(--muted-foreground) 60%, var(--muted-foreground) 100%)",
        backgroundSize: "200% 100%",
        ["--shimmer-duration" as string]: `${duration}s`,
        ...style,
      }}
      {...props}
    />
  );
}

export { ShimmerText };
