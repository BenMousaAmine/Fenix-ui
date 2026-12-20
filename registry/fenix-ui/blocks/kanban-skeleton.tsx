import { cn } from "@/lib/utils";
import { Skeleton, SkeletonText } from "@/registry/fenix-ui/ui/skeleton";

type KanbanSkeletonProps = {
  columns?: ReadonlyArray<number>;
  label?: string;
  className?: string;
};

function CardSkeleton() {
  return (
    <div className="flex flex-col gap-2.5 rounded-xl border border-border bg-card p-3 shadow-xs">
      <SkeletonText className="min-h-5.5 text-body-sm" width="w-4/5" />
      <div className="flex h-6 items-center gap-2">
        <Skeleton className="h-5 w-16 rounded-full" />
        <Skeleton className="ml-auto size-6 rounded-full" />
      </div>
    </div>
  );
}

function KanbanSkeleton({ columns = [2, 3, 2, 1], label = "Loading the board", className }: KanbanSkeletonProps) {
  return (
    <div role="status" data-slot="kanban-skeleton" className={cn("relative", className)}>
      <span className="sr-only">{label}</span>
      <div className="flex gap-4 overflow-hidden pb-2">
        {columns.map((cards, column) => (
          <div key={column} className="flex w-72 shrink-0 flex-col gap-2 rounded-2xl bg-muted/60 p-2.5 ring-1 ring-inset ring-border">
            <div className="px-1.5 py-1">
              <SkeletonText className="text-body-sm" width="w-20" />
            </div>
            <div className="flex min-h-16 flex-col gap-2">
              {Array.from({ length: cards }, (_, index) => (
                <CardSkeleton key={index} />
              ))}
            </div>
            <div className="flex h-8 items-center px-3">
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export { KanbanSkeleton };
