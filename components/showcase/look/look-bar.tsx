"use client";

import { Pause, Play } from "lucide-react";
import { looks, type LookId } from "@/components/showcase/look/looks";
import { useLook } from "@/components/showcase/look/look-provider";
import { Button } from "@/registry/fenix-ui/ui/button";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

function TourButton() {
  const { touring, startTour, stopTour } = useLook();
  return (
    <Button variant="ghost" size="sm" onClick={touring ? stopTour : startTour}>
      {touring ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
      {touring ? "Pause" : "Play all looks"}
    </Button>
  );
}

export function LookBar() {
  const { look, choose } = useLook();
  return (
    <div className="flex min-w-0 flex-col items-start gap-2">
      <div className="-mx-[var(--fenix-gutter)] max-w-[100cqw] overflow-x-auto px-[var(--fenix-gutter)] py-1 [scrollbar-width:none] lg:mx-0 lg:px-0">
        <SegmentedControl material="liquid" size="lg" value={look.id} onValueChange={(id: LookId) => choose(id)} aria-label="Look of the whole site" className="auto-cols-auto">
          {looks.map((item) => (
            <SegmentedControlItem key={item.id} value={item.id} data-look={item.id} className="px-2.5 text-body-sm">
              <span aria-hidden="true" className="size-3 rounded-full ring-1 ring-foreground/25" style={{ background: item.swatch }} />
              {item.label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <TourButton />
    </div>
  );
}
