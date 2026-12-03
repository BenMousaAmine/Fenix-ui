import { Badge } from "@/registry/fenix-ui/ui/badge";

const variants = ["soft", "primary", "secondary", "outline", "success", "warning", "danger"] as const;

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {variants.map((variant) => (
        <Badge key={variant} variant={variant} className="capitalize">
          {variant}
        </Badge>
      ))}
    </div>
  );
}
