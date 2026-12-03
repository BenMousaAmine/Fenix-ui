import { ArrowRight, Plus, Settings, Sparkles } from "lucide-react";
import { Button } from "@/registry/fenix-ui/ui/button";

export default function ButtonIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>
        <Plus />
        New note
      </Button>
      <Button variant="outline">
        Continue
        <ArrowRight />
      </Button>
      <Button variant="secondary" shape="pill">
        <Sparkles />
        Ask AI
      </Button>
      <Button variant="ghost" size="icon" aria-label="Settings">
        <Settings />
      </Button>
    </div>
  );
}
