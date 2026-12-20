import { cn } from "@/lib/utils";
import { Skeleton, SkeletonText } from "@/registry/fenix-ui/ui/skeleton";

type CalendarViewSkeletonProps = {
  today?: number;
  label?: string;
  className?: string;
};

const weekdays = [0, 1, 2, 3, 4, 5, 6];
const weeks = [0, 1, 2, 3, 4, 5];
const busy: ReadonlySet<number> = new Set([2, 9, 10, 17, 18, 24, 31]);

function CalendarViewSkeleton({ today = 4, label = "Loading the calendar", className }: CalendarViewSkeletonProps) {
  return (
    <div role="status" data-slot="calendar-view-skeleton" className={cn("flex flex-col gap-4", className)}>
      <span className="sr-only">{label}</span>
      <div className="flex flex-wrap items-center gap-3">
        <SkeletonText className="text-title-sm" width="w-36" />
        <Skeleton className="ml-auto h-8 w-64 max-w-full" />
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="grid grid-cols-7 border-b border-border bg-muted/40">
            {weekdays.map((day) => (
              <SkeletonText key={day} className="py-2 text-center text-caption" width="w-6" />
            ))}
          </div>
          {weeks.map((week) => (
            <div key={week} className="grid grid-cols-7 border-b border-border last:border-0">
              {weekdays.map((day) => (
                <div key={day} className="flex min-h-16 flex-col gap-1 border-r border-border p-1 last:border-r-0 sm:min-h-24 sm:p-1.5">
                  <Skeleton className="size-6 self-end rounded-full sm:self-start" />
                  {busy.has(week * 7 + day) && <Skeleton className="h-5 rounded-md max-sm:hidden" />}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
          <SkeletonText className="text-body-sm" width="w-16" />
          {Array.from({ length: today }, (_, index) => (
            <SkeletonText key={index} className="px-1 py-1 text-body-sm" width="w-40" />
          ))}
        </div>
      </div>
    </div>
  );
}

export { CalendarViewSkeleton };
