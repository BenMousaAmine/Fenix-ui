"use client";

import { useState, type ReactNode } from "react";
import { Bell, LayoutGrid, List, Search, Sparkles } from "lucide-react";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/fenix-ui/ui/input-group";
import { Kbd } from "@/registry/fenix-ui/ui/kbd";
import { Label } from "@/registry/fenix-ui/ui/label";
import { Progress, ProgressLabel, ProgressValue } from "@/registry/fenix-ui/ui/progress";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Slider } from "@/registry/fenix-ui/ui/slider";
import { Switch } from "@/registry/fenix-ui/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/registry/fenix-ui/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/registry/fenix-ui/ui/tooltip";

function Item({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="font-mono text-caption text-white/80">{name}</span>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

export function GlassComponents() {
  const [view, setView] = useState("grid");
  const [volume, setVolume] = useState<number | readonly number[]>(64);
  return (
    <div className="relative isolate overflow-hidden rounded-3xl p-5 sm:p-8">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[oklch(0.42_0.12_262)] dark:bg-[oklch(0.24_0.08_262)]">
        <div className="absolute -left-16 -top-10 size-72 rounded-full bg-[oklch(0.66_0.22_262)] blur-2xl" />
        <div className="absolute right-0 top-1/4 size-64 rounded-full bg-[oklch(0.7_0.21_350)] blur-2xl" />
        <div className="absolute bottom-0 left-1/3 size-80 rounded-full bg-[oklch(0.84_0.16_80)] blur-3xl" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(115deg,transparent_0_22px,oklch(1_0_0/0.08)_22px_24px)]" />
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <Item name="GlassSurface">
          <GlassSurface radius={28} className="flex w-full max-w-sm flex-col gap-1 p-5">
            <span className="text-body font-medium">Glass surface</span>
            <span className="text-footnote text-foreground/75">The base for building your own components: it refracts in Chromium and blurs elsewhere.</span>
          </GlassSurface>
        </Item>
        <Item name='button variant="glass" · segmented material="liquid"'>
          <Button variant="glass">
            <Sparkles />
            Try it
          </Button>
          <SegmentedControl aria-label="View" material="liquid" value={view} onValueChange={setView}>
            <SegmentedControlItem value="grid">
              <LayoutGrid />
              Grid
            </SegmentedControlItem>
            <SegmentedControlItem value="list">
              <List />
              List
            </SegmentedControlItem>
          </SegmentedControl>
        </Item>
        <Item name='input · input group appearance="glass"'>
          <Input appearance="glass" placeholder="Your name" aria-label="Name" className="max-w-56" />
          <InputGroup appearance="glass" className="max-w-64">
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput placeholder="Search" aria-label="Search" />
            <InputGroupAddon align="end" className="pr-2">
              <Kbd material="glass">⌘K</Kbd>
            </InputGroupAddon>
          </InputGroup>
        </Item>
        <Item name='tabs variant="glass"'>
          <Tabs defaultValue="today">
            <TabsList variant="glass" aria-label="Period">
              <TabsTrigger value="today">Today</TabsTrigger>
              <TabsTrigger value="week">Week</TabsTrigger>
              <TabsTrigger value="month">Month</TabsTrigger>
            </TabsList>
          </Tabs>
        </Item>
        <Item name='badge appearance="glass"'>
          <Badge appearance="glass" dot>
            Info
          </Badge>
          <Badge variant="success" appearance="glass" dot>
            Online
          </Badge>
          <Badge variant="warning" appearance="glass" dot>
            Pending
          </Badge>
          <Badge variant="danger" appearance="glass" dot>
            Offline
          </Badge>
          <Badge variant="secondary" appearance="glass">
            v2.4
          </Badge>
        </Item>
        <Item name='switch · slider material="glass"'>
          <Label className="text-white">
            <Switch material="glass" defaultChecked />
            Wi-Fi
          </Label>
          <Label className="text-white">
            <Switch material="glass" />
            Bluetooth
          </Label>
          <Slider material="glass" value={volume} onValueChange={(next) => setVolume(next)} aria-label="Volume" className="max-w-48" />
        </Item>
        <Item name='progress material="glass"'>
          <Progress material="glass" value={72} className="max-w-64 text-white">
            <ProgressLabel>Backup</ProgressLabel>
            <ProgressValue className="text-white/80" />
          </Progress>
        </Item>
        <Item name='tooltip material="glass" · kbd material="glass"'>
          <Kbd material="glass">Esc</Kbd>
          <Kbd material="glass">⇧</Kbd>
          <TooltipProvider>
            <Tooltip open>
              <TooltipTrigger render={<Button variant="glass" size="icon" aria-label="Notifications" />}>
                <Bell />
              </TooltipTrigger>
              <TooltipContent material="glass" side="right">
                3 new notifications
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </Item>
      </div>
    </div>
  );
}

const rules = [
  { title: "When to use it", items: ["Over rich content: photos, color, maps", "For what floats: docks, bars, menus, controls", "One glass layer at a time, never glass on glass"] },
  { title: "Readability", items: ["Text always sits on a minimum tint", "Contrast of at least 4.5:1 against the lightest point of the background", "No long paragraphs on clear glass"] },
  { title: "Performance", items: ["Live refraction turns on below 720,000 px² of area", "One WebGL scene per view, drawn only when it changes", "Refraction maps are cached per size"] },
];

const support = [
  { where: "Chrome, Edge, Arc", live: "Refraction", scene: "Refraction" },
  { where: "Safari", live: "Blur and edge", scene: "Refraction" },
  { where: "Firefox", live: "Blur and edge", scene: "Refraction" },
  { where: "Reduced transparency", live: "Solid", scene: "Solid" },
  { where: "High contrast, forced colors", live: "Solid with border", scene: "Solid" },
  { where: "No WebGL2", live: "—", scene: "Static, frosted background" },
];

export function GlassRules() {
  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 md:grid-cols-3">
        {rules.map((rule) => (
          <div key={rule.title} className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-5">
            <p className="text-body font-medium">{rule.title}</p>
            <ul className="flex flex-col gap-2 text-body-sm text-muted-foreground">
              {rule.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto rounded-3xl border border-border bg-card">
        <table className="w-full min-w-[32rem] text-body-sm">
          <caption className="sr-only">Browser support</caption>
          <thead>
            <tr className="border-b border-border text-left text-footnote text-muted-foreground">
              <th scope="col" className="px-5 py-3 font-medium">Where</th>
              <th scope="col" className="px-5 py-3 font-medium">On live content</th>
              <th scope="col" className="px-5 py-3 font-medium">Inside GlassScene</th>
            </tr>
          </thead>
          <tbody>
            {support.map((row) => (
              <tr key={row.where} className="border-b border-border last:border-0">
                <th scope="row" className="px-5 py-3 text-left font-medium">
                  {row.where}
                </th>
                <td className="px-5 py-3 text-muted-foreground">{row.live}</td>
                <td className="px-5 py-3 text-muted-foreground">{row.scene}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
