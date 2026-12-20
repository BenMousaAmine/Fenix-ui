import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="skeleton" aria-hidden="true" className={cn("fenix-shimmer rounded-lg bg-muted", className)} {...props} />;
}

type SkeletonTextProps = {
  width?: string;
  className?: string;
};

function SkeletonText({ width = "w-full", className }: SkeletonTextProps) {
  return (
    <div aria-hidden="true" className={className}>
      <Skeleton className={cn("inline-block h-[0.65em] max-w-full rounded-md align-middle", width)} />
    </div>
  );
}

export { Skeleton, SkeletonText };
