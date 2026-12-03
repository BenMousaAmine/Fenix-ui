import { Button } from "@/registry/fenix-ui/ui/button";
import { Spinner } from "@/registry/fenix-ui/ui/spinner";

export default function SpinnerSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Spinner className="size-4" />
      <Spinner className="size-6 text-muted-foreground" />
      <Spinner variant="dots" className="size-8 text-success" />
      <Button variant="outline" disabled>
        <Spinner label="Syncing" />
        Syncing
      </Button>
    </div>
  );
}
