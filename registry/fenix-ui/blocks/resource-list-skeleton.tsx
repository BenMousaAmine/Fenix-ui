import { cn } from "@/lib/utils";
import { Skeleton, SkeletonText } from "@/registry/fenix-ui/ui/skeleton";

type ResourceListSkeletonProps = {
  rows?: number;
  label?: string;
  className?: string;
};

const tabs = ["w-12", "w-16", "w-14", "w-16"];
const columns = ["w-16", "w-14", "w-16", "w-8", "w-24"];

function ResourceListSkeleton({ rows = 10, label = "Loading customers", className }: ResourceListSkeletonProps) {
  return (
    <div role="status" data-slot="resource-list-skeleton" className={cn("flex flex-col", className)}>
      <span className="sr-only">{label}</span>
      <div className="flex flex-col gap-4 border-b border-border px-4 pt-6 md:px-6">
        <div className="flex flex-col gap-1">
          <SkeletonText className="text-title-lg" width="w-40" />
          <div>
            <SkeletonText className="text-body-sm" width="w-80" />
            <SkeletonText className="text-body-sm sm:hidden" width="w-24" />
          </div>
        </div>
        <div className="-mb-px flex gap-1 overflow-hidden">
          {tabs.map((width, index) => (
            <SkeletonText key={index} className="shrink-0 border-b-2 border-transparent px-3 pb-3 pt-1 text-body-sm" width={width} />
          ))}
        </div>
      </div>
      <div className="p-4 md:p-6">
        <div className="@container flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Skeleton className="h-8 w-full @lg:w-64" />
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-8 w-16" />
            <Skeleton className="ml-auto h-8 w-24" />
          </div>
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
            <div className="h-10 border-b border-border bg-muted/40" />
            {Array.from({ length: rows }, (_, row) => (
              <div key={row} className="flex items-center gap-6 border-b border-border px-3 py-2.5 last:border-0">
                <div className="flex min-w-48 flex-1 items-center gap-3">
                  <Skeleton className="size-8 shrink-0" />
                  <div className="flex-1">
                    <SkeletonText className="text-body-sm" width="w-32" />
                    <SkeletonText className="text-caption" width="w-40" />
                  </div>
                </div>
                {columns.map((width, column) => (
                  <Skeleton key={column} className={cn("h-3.5 shrink-0 max-md:hidden", width)} />
                ))}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SkeletonText className="text-footnote" width="w-20" />
            <Skeleton className="h-8 w-[26rem] max-w-full max-sm:h-19" />
          </div>
        </div>
      </div>
    </div>
  );
}

export { ResourceListSkeleton };
