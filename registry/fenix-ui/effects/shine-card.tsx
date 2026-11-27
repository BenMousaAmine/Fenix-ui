import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ShineCardProps = ComponentProps<"div"> & {
  shineColor?: string;
};

function ShineCard({ className, shineColor = "oklch(1 0 0 / 0.5)", children, ...props }: ShineCardProps) {
  return (
    <div data-slot="shine-card" className={cn("group/shine relative isolate overflow-hidden rounded-2xl border border-border bg-card", className)} {...props}>
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[20%] translate-x-[-110%] group-hover/shine:translate-x-[110%] group-hover/shine:transition-transform group-hover/shine:duration-[900ms] group-hover/shine:ease-[var(--fenix-ease-out)] motion-reduce:hidden"
        style={{ background: `linear-gradient(105deg, transparent 40%, ${shineColor} 50%, transparent 60%)` }}
      />
    </div>
  );
}

export { ShineCard };
