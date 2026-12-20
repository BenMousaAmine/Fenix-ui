"use client";

import { useEffect, useState, type ReactNode } from "react";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Clinic } from "@/components/showcase/landing/trades/clinic";
import { Flats } from "@/components/showcase/landing/trades/flats";
import { Roastery } from "@/components/showcase/landing/trades/roastery";
import { WorldEmpty, WorldFailed, WorldWaiting } from "@/components/showcase/landing/trades/world-states";
import { cn } from "@/lib/utils";
import type { World, WorldId } from "@/components/showcase/landing/trades/worlds";

type Moment = "use" | "waiting" | "empty" | "failed";

const moments: ReadonlyArray<{ value: Moment; label: string }> = [
  { value: "use", label: "In use" },
  { value: "waiting", label: "Loading" },
  { value: "empty", label: "Empty" },
  { value: "failed", label: "Failed" },
];

const retryTime = 1800;

const screens: Record<WorldId, () => ReactNode> = { roastery: Roastery, clinic: Clinic, flats: Flats };

function ScreenBody({ world, moment, onRetry }: { world: World; moment: Moment; onRetry: () => void }) {
  const Screen = screens[world.id];
  if (moment === "waiting") return <WorldWaiting world={world} />;
  if (moment === "empty") return <WorldEmpty world={world} />;
  if (moment === "failed") return <WorldFailed world={world} onRetry={onRetry} />;
  return <Screen />;
}

export function TradeScreen({ world }: { world: World }) {
  const [moment, setMoment] = useState<Moment>("use");
  const [retrying, setRetrying] = useState(false);

  useEffect(() => {
    if (!retrying) return;
    const timer = window.setTimeout(() => {
      setRetrying(false);
      setMoment("use");
    }, retryTime);
    return () => window.clearTimeout(timer);
  }, [retrying]);

  function retry() {
    setRetrying(true);
    setMoment("waiting");
  }

  function choose(next: Moment) {
    setRetrying(false);
    setMoment(next);
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className={cn(`world-${world.id}`, "@container flex min-h-[28rem] flex-1 flex-col overflow-hidden rounded-xl border border-border bg-card shadow-lg")}>
        <div className="flex h-11 shrink-0 items-center justify-between border-b border-border px-5">
          <h3 className="text-body font-semibold">{world.product}</h3>
          <span className="text-footnote text-muted-foreground">Friday 18 December</span>
        </div>
        <ScreenBody world={world} moment={moment} onRetry={retry} />
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <SegmentedControl size="sm" value={moment} onValueChange={choose} aria-label="Moment of the screen">
          {moments.map((item) => (
            <SegmentedControlItem key={item.value} value={item.value} className="px-3">
              {item.label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
        <p className="text-footnote text-muted-foreground">An example we built with Fenix pieces and sample data. Try it.</p>
      </div>
    </div>
  );
}
