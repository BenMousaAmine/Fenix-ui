import { Badge } from "@/registry/fenix-ui/ui/badge";

export default function BadgeGlass() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge appearance="glass" variant="secondary">
        12 photos
      </Badge>
      <Badge appearance="glass" variant="success" dot>
        Live
      </Badge>
      <Badge appearance="glass" variant="danger">
        Sold out
      </Badge>
    </div>
  );
}
