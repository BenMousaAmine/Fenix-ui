import { cn } from "@/lib/utils";
import { Skeleton, SkeletonText } from "@/registry/fenix-ui/ui/skeleton";

type OrderHistorySkeletonProps = {
  orders?: ReadonlyArray<{ items: number; actions?: number }>;
  label?: string;
  className?: string;
};

function OrderHistorySkeleton({ orders = [{ items: 2, actions: 1 }, { items: 1 }, { items: 2 }, { items: 1 }], label = "Loading your orders", className }: OrderHistorySkeletonProps) {
  return (
    <div role="status" data-slot="order-history-skeleton" className={cn("flex flex-col gap-4", className)}>
      <span className="sr-only">{label}</span>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SkeletonText className="text-title-sm" width="w-28" />
        <Skeleton className="h-8 w-68" />
      </div>
      <div className="flex flex-col gap-3">
        {orders.map(({ items, actions = 0 }, order) => (
          <div key={order} className="overflow-hidden rounded-3xl border border-border bg-card">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-border bg-muted/40 px-5 py-3 text-footnote">
              <SkeletonText width="w-28" />
              <SkeletonText width="w-32" />
              <SkeletonText width="w-12" />
              <Skeleton className="ml-auto h-5 w-20 rounded-full" />
            </div>
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
              <div className="flex flex-1 flex-col gap-3">
                {Array.from({ length: items }, (_, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Skeleton className="size-14 shrink-0 rounded-xl" />
                    <div className="flex-1">
                      <SkeletonText className="text-body-sm" width="w-36" />
                      <SkeletonText className="text-caption" width="w-28" />
                    </div>
                  </div>
                ))}
              </div>
              {actions > 0 && (
                <div className="flex flex-wrap gap-2 sm:flex-col">
                  {Array.from({ length: actions }, (_, index) => (
                    <Skeleton key={index} className="h-8 w-32" />
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export { OrderHistorySkeleton };
