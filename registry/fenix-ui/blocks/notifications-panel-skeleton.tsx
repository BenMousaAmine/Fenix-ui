import { cn } from "@/lib/utils";
import { Skeleton } from "@/registry/fenix-ui/ui/skeleton";

type NotificationsPanelSkeletonProps = {
  label?: string;
  className?: string;
};

function NotificationsPanelSkeleton({ label = "Loading notifications", className }: NotificationsPanelSkeletonProps) {
  return (
    <span role="status" data-slot="notifications-panel-skeleton" className={cn("relative inline-flex size-8", className)}>
      <span className="sr-only">{label}</span>
      <Skeleton className="size-8 rounded-md" />
    </span>
  );
}

export { NotificationsPanelSkeleton };
