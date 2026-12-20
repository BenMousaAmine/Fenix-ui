import { cn } from "@/lib/utils";
import { Card, CardAction, CardContent, CardHeader } from "@/registry/fenix-ui/ui/card";
import { Skeleton, SkeletonText } from "@/registry/fenix-ui/ui/skeleton";

type DashboardOverviewSkeletonProps = {
  kpis?: number;
  customers?: number;
  activity?: number;
  label?: string;
  className?: string;
};

const rows = (count: number) => Array.from({ length: count }, (_, index) => index);

function ChartCard({ control = false, className }: { control?: boolean; className?: string }) {
  return (
    <Card className={className}>
      <CardHeader>
        <div>
          <SkeletonText className="text-title-sm" width="w-40" />
          {control && <SkeletonText className="text-title-sm sm:hidden" width="w-16" />}
        </div>
        <SkeletonText className="text-body-sm" width="w-28" />
        {control && (
          <CardAction>
            <Skeleton className="h-8 w-40" />
          </CardAction>
        )}
      </CardHeader>
      <CardContent>
        <Skeleton className="h-72" />
      </CardContent>
    </Card>
  );
}

function DashboardOverviewSkeleton({ kpis = 4, customers = 5, activity = 5, label = "Loading the overview", className }: DashboardOverviewSkeletonProps) {
  return (
    <div role="status" data-slot="dashboard-overview-skeleton" className={cn("flex flex-col", className)}>
      <span className="sr-only">{label}</span>
      <div className="flex flex-col gap-1 border-b border-border px-4 py-6 md:px-6">
        <SkeletonText className="text-title-lg" width="w-44" />
        <SkeletonText className="text-body-sm" width="w-64" />
      </div>
      <div className="flex flex-col gap-4 p-4 md:p-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {rows(kpis).map((index) => (
            <Card key={index} className="gap-3">
              <CardHeader>
                <SkeletonText className="text-body-sm" width="w-28" />
                <CardAction>
                  <Skeleton className="h-5 w-16 rounded-full" />
                </CardAction>
              </CardHeader>
              <CardContent className="flex items-end justify-between gap-2">
                <SkeletonText className="text-title-lg" width="w-24" />
                <Skeleton className="h-8 w-24" />
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid gap-4 xl:grid-cols-3">
          <ChartCard control className="xl:col-span-2" />
          <ChartCard />
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <SkeletonText className="text-title-sm" width="w-32" />
              <SkeletonText className="text-body-sm" width="w-36" />
            </CardHeader>
            <CardContent className="flex flex-col divide-y divide-border">
              {rows(customers).map((index) => (
                <div key={index} className="flex items-center gap-3 py-3">
                  <Skeleton className="size-9 rounded-full" />
                  <div className="flex-1">
                    <SkeletonText className="text-body-sm" width="w-32" />
                    <SkeletonText className="text-caption" width="w-24" />
                  </div>
                  <SkeletonText className="text-body-sm" width="w-14" />
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <SkeletonText className="text-title-sm" width="w-32" />
              <SkeletonText className="text-body-sm" width="w-40" />
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-5 border-l border-border pl-5">
                {rows(activity).map((index) => (
                  <div key={index}>
                    <SkeletonText className="text-body-sm" width="w-4/5" />
                    {index === 1 && <SkeletonText className="text-body-sm sm:hidden" width="w-1/3" />}
                    <SkeletonText className="text-caption" width="w-20" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export { DashboardOverviewSkeleton };
