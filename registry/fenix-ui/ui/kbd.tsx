import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

function Kbd({ className, material = "solid", ...props }: ComponentProps<"kbd"> & { material?: "solid" | "glass" }) {
  return (
    <kbd
      data-slot="kbd"
      data-material={material === "glass" ? "frosted-thin" : undefined}
      className={cn(
        "pointer-events-none inline-flex h-5 min-w-5 select-none items-center justify-center gap-1 rounded-md border border-border bg-card px-1.5 font-mono text-caption font-medium text-muted-foreground shadow-[inset_0_-1px_0_var(--border)] [&_svg:not([class*='size-'])]:size-3",
        material === "glass" && "border-[var(--m-rim)] bg-[var(--m-bg)] text-foreground/80 shadow-[inset_0_-1px_0_var(--m-rim)]",
        className,
      )}
      {...props}
    />
  );
}

function KbdGroup({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="kbd-group" className={cn("inline-flex items-center gap-1", className)} {...props} />;
}

export { Kbd, KbdGroup };
