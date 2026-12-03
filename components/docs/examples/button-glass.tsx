import { Plus } from "lucide-react";
import { Button } from "@/registry/fenix-ui/ui/button";

export default function ButtonGlass() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="glass" shape="pill">
        Cancel
      </Button>
      <Button shape="pill">Continue</Button>
      <Button variant="glass" shape="pill" size="icon" aria-label="Add">
        <Plus />
      </Button>
    </div>
  );
}
