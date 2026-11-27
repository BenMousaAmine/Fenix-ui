"use client";

import { Meter as MeterPrimitive } from "@base-ui/react/meter";
import { cn } from "@/lib/utils";

type MeterProps = MeterPrimitive.Root.Props & {
  label?: string;
  warnAt?: number;
  dangerAt?: number;
};

function Meter({ className, label, value, max = 100, warnAt = 75, dangerAt = 90, ...props }: MeterProps) {
  const ratio = max > 0 ? (value / max) * 100 : 0;
  const level = ratio >= dangerAt ? "danger" : ratio >= warnAt ? "warning" : "normal";
  return (
    <MeterPrimitive.Root
      data-slot="meter"
      data-level={level}
      value={value}
      max={max}
      className={cn("group/meter grid w-full grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2", className)}
      {...props}
    >
      {label && <MeterPrimitive.Label className="text-body-sm font-medium">{label}</MeterPrimitive.Label>}
      <MeterPrimitive.Value className="col-start-2 font-mono text-footnote tabular-nums text-muted-foreground" />
      <MeterPrimitive.Track className="col-span-2 h-2 overflow-hidden rounded-full bg-fenix-gray-5">
        <MeterPrimitive.Indicator className="block h-full rounded-full bg-primary transition-[width,background-color] duration-[var(--fenix-duration-smooth)] ease-spring group-data-[level=danger]/meter:bg-destructive group-data-[level=warning]/meter:bg-warning" />
      </MeterPrimitive.Track>
    </MeterPrimitive.Root>
  );
}

export { Meter };
