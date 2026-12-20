import { cn } from "@/lib/utils";
import { Skeleton, SkeletonText } from "@/registry/fenix-ui/ui/skeleton";

type InboxSkeletonProps = {
  rows?: number;
  label?: string;
  className?: string;
};

function InboxSkeleton({ rows = 6, label = "Loading messages", className }: InboxSkeletonProps) {
  return (
    <div role="status" data-slot="inbox-skeleton" className={cn("flex h-[calc(100svh-3.5rem)] min-h-[32rem] overflow-hidden", className)}>
      <span className="sr-only">{label}</span>
      <div className="flex w-full flex-col border-border md:w-[38%] md:border-r">
        <div className="flex flex-col gap-3 border-b border-border p-3">
          <Skeleton className="h-9" />
          <Skeleton className="h-8" />
        </div>
        <div className="p-2">
          {Array.from({ length: rows }, (_, index) => (
            <div key={index} className="flex gap-3 p-3">
              <Skeleton className="size-9 shrink-0 rounded-full" />
              <div className="flex flex-1 flex-col gap-0.5">
                <SkeletonText className="text-body-sm" width="w-32" />
                <SkeletonText className="text-body-sm" width="w-48" />
                <SkeletonText className="text-caption" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col max-md:hidden">
        <div className="flex gap-1 border-b border-border p-2">
          <Skeleton className="size-8" />
          <Skeleton className="size-8" />
        </div>
        <div className="flex flex-col gap-4 border-b border-border p-5">
          <SkeletonText className="text-title" width="w-72" />
          <div className="flex items-center gap-3">
            <Skeleton className="size-9 rounded-full" />
            <div className="flex-1">
              <SkeletonText className="text-body-sm" width="w-32" />
              <SkeletonText className="text-caption" width="w-44" />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 p-5 text-body-sm">
          <SkeletonText width="w-24" />
          <SkeletonText width="w-11/12" />
          <SkeletonText width="w-3/4" />
        </div>
      </div>
    </div>
  );
}

export { InboxSkeleton };
