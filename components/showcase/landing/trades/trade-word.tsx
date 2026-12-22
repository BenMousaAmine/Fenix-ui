"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { cn } from "@/lib/utils";
import { worlds, type World, type WorldId } from "@/components/showcase/landing/trades/worlds";

const items = worlds.map((world) => ({ value: world.id, label: world.phrase }));

export function TradeWord({ world, onWorld }: { world: World; onWorld: (id: WorldId) => void }) {
  return (
    <Select items={items} value={world.id} onValueChange={(value) => value && onWorld(value as WorldId)}>
      <SelectTrigger
        aria-label="The trade you run"
        className={cn(`world-${world.id}`, "inline-flex min-w-0 gap-1 rounded-none border-0 border-b-[3px] border-primary bg-transparent px-0 align-baseline text-[length:inherit] pointer-coarse:text-[length:inherit] font-semibold leading-[inherit] tracking-[inherit] !text-info-text shadow-none data-[size=md]:h-[1.25em] hover:border-foreground [&_svg]:size-[0.6em]")}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="min-w-64">
        {worlds.map((item) => (
          <SelectItem key={item.id} value={item.id} className="min-h-11 text-body">
            <span className={cn(`world-${item.id}`, "flex items-center gap-2.5")}>
              <span aria-hidden="true" className="size-3 rounded-full bg-primary" />
              {item.phrase}
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
