import { Sparkles } from "lucide-react";
import { Badge } from "@/registry/fenix-ui/ui/badge";

export default function BadgeSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge size="sm">Small</Badge>
      <Badge size="md">Medium</Badge>
      <Badge size="lg">Large</Badge>
      <Badge variant="success" dot>
        Online
      </Badge>
      <Badge variant="secondary" shape="square">
        v2.4
      </Badge>
      <Badge variant="primary">
        <Sparkles />
        New
      </Badge>
    </div>
  );
}
