import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

function FocusCards({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="focus-cards"
      className={cn(
        "grid gap-4 *:transition-[filter,scale,opacity] *:duration-[var(--fenix-duration-smooth)] *:ease-spring [&:has(>*:hover)>*:not(:hover)]:scale-[0.98] [&:has(>*:hover)>*:not(:hover)]:opacity-60 [&:has(>*:hover)>*:not(:hover)]:blur-[3px] motion-reduce:[&:has(>*:hover)>*:not(:hover)]:scale-100",
        className,
      )}
      {...props}
    />
  );
}

export { FocusCards };
