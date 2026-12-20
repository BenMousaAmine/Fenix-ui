"use client";

import { Package } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { Progress } from "@/registry/fenix-ui/ui/progress";
import type { Order } from "@/components/showcase/landing/trades/roastery-data";
import { usePacking } from "@/components/showcase/landing/trades/use-packing";
import { WorldEmpty } from "@/components/showcase/landing/trades/world-states";
import { worldById } from "@/components/showcase/landing/trades/worlds";

type Packing = ReturnType<typeof usePacking>;

function QueueRow({ order, active, onOpen }: { order: Order; active: boolean; onOpen: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onOpen}
      className={cn("flex min-h-11 w-full items-center justify-between gap-3 rounded-lg px-3 text-left outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50", active && "bg-fenix-blue-4 hover:bg-fenix-blue-4")}
    >
      <span className="truncate text-body font-medium">{order.customer}</span>
      <span className="shrink-0 text-footnote tabular-nums text-muted-foreground">{order.bags.length === 1 ? "1 coffee" : `${order.bags.length} coffees`}</span>
    </button>
  );
}

function Queue({ packing }: { packing: Packing }) {
  const pickups = [...new Set(packing.queue.map((order) => order.pickup))];
  return (
    <nav aria-label="Boxes to pack" className="flex flex-col gap-4 border-b border-border p-3 @2xl:w-64 @2xl:shrink-0 @2xl:border-b-0 @2xl:border-r">
      {pickups.map((pickup) => {
        const group = packing.queue.filter((order) => order.pickup === pickup);
        return (
          <section key={pickup} aria-label={`Pickup at ${pickup}`}>
            <p className="flex items-baseline justify-between px-3 pb-1 text-body-sm text-muted-foreground">
              <span>
                Courier at <span className="font-semibold tabular-nums text-foreground">{pickup}</span>
              </span>
              <span className="tabular-nums">{group.length} left</span>
            </p>
            {group.map((order) => (
              <QueueRow key={order.id} order={order} active={packing.open?.id === order.id} onOpen={() => packing.openOrder(order.id)} />
            ))}
          </section>
        );
      })}
    </nav>
  );
}

function OpenBox({ order, packing }: { order: Order; packing: Packing }) {
  const done = order.bags.filter((bag) => packing.isTicked(order, bag.id)).length;
  const missing = order.bags.length - done;
  return (
    <section aria-label={`Order for ${order.customer}`} className="flex min-w-0 flex-1 flex-col p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-title">{order.customer}</h3>
          <p className="text-body-sm text-muted-foreground">Order {order.id}, courier at {order.pickup}</p>
        </div>
        <Badge variant={missing ? "warning" : "success"} shape="square">
          {missing ? `${missing} missing` : "Complete"}
        </Badge>
      </div>
      <ul className="mt-4 flex flex-col">
        {order.bags.map((bag) => (
          <li key={bag.id} className="border-t border-border">
            <label className="flex min-h-14 cursor-pointer items-center gap-3 py-2">
              <Checkbox checked={packing.isTicked(order, bag.id)} onCheckedChange={(value) => packing.tick(order, bag.id, value)} aria-label={`${bag.coffee}, ${bag.grind}, in the box`} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-body font-medium">{bag.coffee}</span>
                <span className="block text-footnote text-muted-foreground">Roasted {bag.roasted}</span>
              </span>
              <span className="text-right">
                <span className="block text-body font-semibold text-info-text">{bag.grind}</span>
                <span className="block text-footnote tabular-nums text-muted-foreground">{bag.amount}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-center gap-4 pt-4">
        <Progress value={done} max={order.bags.length} aria-label={`${done} of ${order.bags.length} coffees in the box`} />
        <Button size="lg" disabled={missing > 0} onClick={() => packing.pack(order)}>
          <Package aria-hidden="true" />
          Close the box
        </Button>
      </div>
    </section>
  );
}

export function Roastery() {
  const packing = usePacking();
  if (!packing.open) return <WorldEmpty world={worldById("roastery")} />;
  return (
    <div className="flex flex-1 flex-col @2xl:flex-row">
      <Queue packing={packing} />
      <OpenBox order={packing.open} packing={packing} />
    </div>
  );
}
