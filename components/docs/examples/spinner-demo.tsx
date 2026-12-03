import { Spinner } from "@/registry/fenix-ui/ui/spinner";

const variants = ["ring", "dots", "bars", "orbit", "pulse"] as const;

export default function SpinnerDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      {variants.map((variant) => (
        <div key={variant} className="flex flex-col items-center gap-3">
          <Spinner variant={variant} className="size-6 text-primary" />
          <span className="font-mono text-caption text-muted-foreground">{variant}</span>
        </div>
      ))}
    </div>
  );
}
