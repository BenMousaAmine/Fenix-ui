import { Card, CardContent, CardHeader } from "@/registry/fenix-ui/ui/card";
import { Skeleton, SkeletonText } from "@/registry/fenix-ui/ui/skeleton";

export default function SkeletonTextDemo() {
  return (
    <Card role="status" aria-label="Loading revenue" className="w-72">
      <CardHeader>
        <SkeletonText className="text-title-sm" width="w-32" />
        <SkeletonText className="text-body-sm" width="w-44" />
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <SkeletonText className="text-display-sm" width="w-40" />
        <Skeleton className="h-24" />
      </CardContent>
    </Card>
  );
}
