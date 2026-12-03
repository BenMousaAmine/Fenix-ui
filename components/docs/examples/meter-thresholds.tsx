import { Meter } from "@/registry/fenix-ui/ui/meter";

export default function MeterThresholds() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <Meter label="Seats" value={18} max={25} warnAt={60} dangerAt={85} format={{ style: "decimal" }} />
      <Meter label="Monthly budget" value={3400} max={5000} format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} />
    </div>
  );
}
