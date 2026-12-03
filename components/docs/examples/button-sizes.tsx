import { Plus } from "lucide-react";
import { Button } from "@/registry/fenix-ui/ui/button";

export default function ButtonSizes() {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button>Medium</Button>
        <Button size="lg">Large</Button>
        <Button size="xl">Extra large</Button>
      </div>
      <div className="flex items-center gap-3">
        <Button size="icon-xs" variant="outline" aria-label="Add">
          <Plus />
        </Button>
        <Button size="icon-sm" variant="outline" aria-label="Add">
          <Plus />
        </Button>
        <Button size="icon" variant="outline" aria-label="Add">
          <Plus />
        </Button>
        <Button size="icon-lg" variant="outline" aria-label="Add">
          <Plus />
        </Button>
      </div>
    </div>
  );
}
