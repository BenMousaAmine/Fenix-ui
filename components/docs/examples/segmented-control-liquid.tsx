"use client";

import { useState } from "react";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

export default function SegmentedControlLiquid() {
  const [tab, setTab] = useState("photos");

  return (
    <SegmentedControl aria-label="Library" material="liquid" value={tab} onValueChange={setTab}>
      <SegmentedControlItem value="photos">Photos</SegmentedControlItem>
      <SegmentedControlItem value="albums">Albums</SegmentedControlItem>
      <SegmentedControlItem value="shared">Shared</SegmentedControlItem>
    </SegmentedControl>
  );
}
