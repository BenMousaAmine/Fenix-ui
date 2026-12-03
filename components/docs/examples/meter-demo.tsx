import { Meter } from "@/registry/fenix-ui/ui/meter";

export default function MeterDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <Meter label="API calls" value={42} />
      <Meter label="Storage used" value={81} />
      <Meter label="Plan seats" value={96} />
    </div>
  );
}
