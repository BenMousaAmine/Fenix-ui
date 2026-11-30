"use client";

import { useState } from "react";
import { Bold, Italic, LayoutGrid, List, Plus, Settings, Trash2, Underline } from "lucide-react";
import { Scene } from "@/components/showcase/scene";
import { Button } from "@/registry/fenix-ui/ui/button";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Toggle } from "@/registry/fenix-ui/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/registry/fenix-ui/ui/toggle-group";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-3 md:grid-cols-[9rem_minmax(0,1fr)] md:items-center">
      <span className="font-mono text-caption text-muted-foreground">{label}</span>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

export function UiActions() {
  const [loading, setLoading] = useState(false);
  const [period, setPeriod] = useState("month");
  const [view, setView] = useState("grid");

  const fakeSave = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1600);
  };

  return (
    <div className="flex flex-col gap-8">
      <Row label="button · variants">
        <Button>Save</Button>
        <Button variant="secondary">Cancel</Button>
        <Button variant="outline">Export</Button>
        <Button variant="ghost">Details</Button>
        <Button variant="destructive">
          <Trash2 />
          Delete
        </Button>
        <Button variant="destructive-soft">Remove</Button>
        <Button variant="link">Learn more</Button>
      </Row>
      <Row label="button · sizes">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
        <Button size="icon-sm" variant="outline" aria-label="Settings">
          <Settings />
        </Button>
        <Button size="icon" aria-label="Add">
          <Plus />
        </Button>
      </Row>
      <Row label="button · states">
        <Button loading={loading} onClick={fakeSave}>
          Save changes
        </Button>
        <Button disabled>Disabled</Button>
      </Row>
      <Row label="toggle">
        <Toggle aria-label="Bold" variant="outline">
          <Bold />
        </Toggle>
        <ToggleGroup aria-label="Formatting" multiple>
          <ToggleGroupItem value="bold" aria-label="Bold">
            <Bold />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic">
            <Italic />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline">
            <Underline />
          </ToggleGroupItem>
        </ToggleGroup>
      </Row>
      <Row label="segmented control">
        <SegmentedControl aria-label="Period" value={period} onValueChange={setPeriod}>
          <SegmentedControlItem value="day">Day</SegmentedControlItem>
          <SegmentedControlItem value="week">Week</SegmentedControlItem>
          <SegmentedControlItem value="month">Month</SegmentedControlItem>
          <SegmentedControlItem value="year">Year</SegmentedControlItem>
        </SegmentedControl>
      </Row>
      <Scene>
        <div className="flex flex-wrap items-center gap-4">
          <Button variant="glass" size="lg">
            Glass button
          </Button>
          <SegmentedControl aria-label="View" value={view} onValueChange={setView} material="liquid" size="lg">
            <SegmentedControlItem value="grid">
              <LayoutGrid />
              Grid
            </SegmentedControlItem>
            <SegmentedControlItem value="list">
              <List />
              List
            </SegmentedControlItem>
          </SegmentedControl>
        </div>
      </Scene>
    </div>
  );
}
