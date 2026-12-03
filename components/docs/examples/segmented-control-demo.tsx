"use client";

import { useState } from "react";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

export default function SegmentedControlDemo() {
  const [period, setPeriod] = useState("week");

  return (
    <SegmentedControl aria-label="Period" value={period} onValueChange={setPeriod}>
      <SegmentedControlItem value="day">Day</SegmentedControlItem>
      <SegmentedControlItem value="week">Week</SegmentedControlItem>
      <SegmentedControlItem value="month">Month</SegmentedControlItem>
      <SegmentedControlItem value="year">Year</SegmentedControlItem>
    </SegmentedControl>
  );
}
