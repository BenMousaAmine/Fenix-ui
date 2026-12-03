import { ProgressRing } from "@/registry/fenix-ui/ui/progress";

export default function ProgressRingDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <ProgressRing value={72} label="Storage used" />
      <ProgressRing value={9} max={12} size={88} thickness={8} tone="success" label="Months paid">
        9/12
      </ProgressRing>
      <ProgressRing value={95} size={48} thickness={5} tone="danger" label="Disk almost full" />
    </div>
  );
}
