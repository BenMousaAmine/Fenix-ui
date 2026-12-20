import { cn } from "@/lib/utils";
import { Skeleton, SkeletonText } from "@/registry/fenix-ui/ui/skeleton";

type PortfolioSkeletonProps = {
  holdings?: number;
  label?: string;
  className?: string;
};

function PortfolioSkeleton({ holdings = 6, label = "Loading your portfolio", className }: PortfolioSkeletonProps) {
  return (
    <div role="status" data-slot="portfolio-skeleton" className={cn("flex flex-col gap-6 rounded-[2rem] border border-border bg-card p-5 sm:p-6", className)}>
      <span className="sr-only">{label}</span>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <SkeletonText className="text-body-sm" width="w-28" />
          <SkeletonText className="text-display-sm" width="w-56" />
          <SkeletonText className="text-footnote" width="w-60" />
        </div>
        <Skeleton className="h-8 w-60" />
      </div>
      <Skeleton className="h-56" />
      <div className="grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((index) => (
          <div key={index} className="rounded-2xl bg-muted/50 p-3">
            <SkeletonText className="text-caption" width="w-16" />
            <SkeletonText className="text-body" width="w-24" />
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-3">
        <SkeletonText className="text-body-sm" width="w-20" />
        <Skeleton className="h-3 rounded-full" />
        <div className="flex flex-col gap-1">
          <SkeletonText className="text-footnote" width="w-64" />
          <SkeletonText className="text-footnote sm:hidden" width="w-24" />
        </div>
      </div>
      <div className="-mx-5 overflow-hidden sm:-mx-6">
        <div className="border-b border-border px-5 py-2 sm:px-6">
          <SkeletonText className="text-footnote" width="w-12" />
        </div>
        {Array.from({ length: holdings }, (_, index) => (
          <div key={index} className="flex items-center gap-3 border-b border-border px-5 py-3 last:border-0 sm:px-6">
            <Skeleton className="size-9 rounded-xl" />
            <div className="flex-1">
              <SkeletonText className="text-body-sm" width="w-16" />
              <SkeletonText className="text-caption" width="w-40" />
            </div>
            <Skeleton className="h-3.5 w-20" />
          </div>
        ))}
      </div>
      <div>
        <SkeletonText className="text-caption" width="w-72" />
        <SkeletonText className="text-caption sm:hidden" width="w-20" />
      </div>
    </div>
  );
}

export { PortfolioSkeleton };
