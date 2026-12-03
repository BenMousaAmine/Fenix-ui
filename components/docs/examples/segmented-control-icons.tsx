"use client";

import { useState } from "react";
import { LayoutGrid, List } from "lucide-react";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

export default function SegmentedControlIcons() {
  const [view, setView] = useState("grid");
  const [plan, setPlan] = useState("yearly");

  return (
    <div className="flex flex-col items-center gap-5">
      <SegmentedControl aria-label="View" size="sm" value={view} onValueChange={setView}>
        <SegmentedControlItem value="grid">
          <LayoutGrid className="size-3.5" />
          Grid
        </SegmentedControlItem>
        <SegmentedControlItem value="list">
          <List className="size-3.5" />
          List
        </SegmentedControlItem>
      </SegmentedControl>
      <SegmentedControl aria-label="Billing" size="lg" value={plan} onValueChange={setPlan}>
        <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
        <SegmentedControlItem value="yearly">Yearly · 2 months free</SegmentedControlItem>
      </SegmentedControl>
    </div>
  );
}
