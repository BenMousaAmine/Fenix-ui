import { Badge } from "@/registry/fenix-ui/ui/badge";

const appearances = ["soft", "solid", "outline"] as const;
const tones = [
  { variant: "info", label: "In review" },
  { variant: "success", label: "Paid" },
  { variant: "warning", label: "Pending" },
  { variant: "danger", label: "Failed" },
] as const;

export default function BadgeAppearances() {
  return (
    <div className="flex flex-col gap-3">
      {appearances.map((appearance) => (
        <div key={appearance} className="flex flex-wrap items-center gap-2">
          <span className="w-16 font-mono text-caption text-muted-foreground">{appearance}</span>
          {tones.map((tone) => (
            <Badge key={tone.variant} variant={tone.variant} appearance={appearance}>
              {tone.label}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  );
}
