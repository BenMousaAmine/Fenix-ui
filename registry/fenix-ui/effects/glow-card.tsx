import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type GlowCardProps = ComponentProps<"div"> & {
  colors?: string[];
  always?: boolean;
  innerClassName?: string;
};

const defaultColors = ["var(--primary)", "var(--chart-4)", "var(--chart-2)"];

function GlowCard({ className, innerClassName, colors = defaultColors, always = false, children, ...props }: GlowCardProps) {
  return (
    <div data-slot="glow-card" className={cn("group/glow relative isolate rounded-2xl", className)} {...props}>
      <div
        aria-hidden="true"
        className={cn(
          "absolute -inset-1 -z-10 rounded-[inherit] blur-xl transition-opacity duration-[var(--fenix-duration-smooth)] ease-spring",
          always ? "opacity-60" : "opacity-0 group-hover/glow:opacity-70 group-focus-within/glow:opacity-70",
        )}
        style={{ background: `linear-gradient(135deg, ${colors.join(", ")})` }}
      />
      <div className={cn("relative h-full rounded-[inherit] border border-border bg-card", innerClassName)}>{children}</div>
    </div>
  );
}

export { GlowCard };
