"use client";

import { useState } from "react";
import { Calendar, Compass, Droplet, Home, Library, Search, User } from "lucide-react";
import { WallpaperCanvas } from "@/components/showcase/glass-desktop";
import { GlassNotifications, type GlassNotification } from "@/registry/fenix-ui/blocks/glass-notifications";
import { GlassTabBar, type GlassTab } from "@/registry/fenix-ui/blocks/glass-tab-bar";
import { GlassCalendarWidget, GlassWeatherWidget } from "@/registry/fenix-ui/blocks/glass-widgets";
import { useLiquidGlass } from "@/registry/fenix-ui/hooks/use-liquid-glass";
import { Button } from "@/registry/fenix-ui/ui/button";
import { toast } from "@/registry/fenix-ui/ui/toast";

const tabs: ReadonlyArray<GlassTab> = [
  { id: "home", label: "Home", icon: <Home /> },
  { id: "explore", label: "Explore", icon: <Compass /> },
  { id: "library", label: "Library", icon: <Library /> },
  { id: "profile", label: "Profile", icon: <User /> },
];

const heroNotifications: ReadonlyArray<GlassNotification> = [
  { id: "h1", app: "Fenix UI", icon: <Droplet />, tile: "from-[oklch(0.72_0.15_240)] to-[oklch(0.55_0.2_262)] text-white", title: "Liquid Glass is ready", body: "Turn it on and every page of the library becomes glass.", time: "now" },
  { id: "h2", app: "Calendar", icon: <Calendar />, tile: "from-[oklch(0.8_0.15_160)] to-[oklch(0.62_0.17_190)] text-white", title: "Glass workshop", body: "Today at 4:00 PM", time: "2h ago" },
];

export function GlassHero() {
  const [glass, setGlass] = useLiquidGlass();
  const [tab, setTab] = useState("home");
  return (
    <div className="mx-auto grid max-w-content items-center gap-10 px-[var(--fenix-gutter)] pb-16 pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:pt-20">
      <div>
        <p className="font-mono text-caption uppercase tracking-widest text-primary">Fenix UI · liquid glass</p>
        <h1 className="mt-4 max-w-[14ch] text-display text-balance">Glass that bends light.</h1>
        <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
          Real refraction at the edge, specular highlights, floating bars and controls made of glass, in the style of iOS and macOS. With solid fallbacks for every browser and for people who prefer less transparency.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button size="lg" shape="pill" onClick={() => setGlass({ enabled: !glass.enabled })}>
            <Droplet className={glass.enabled ? "fill-current" : undefined} aria-hidden="true" />
            {glass.enabled ? "Turn off Liquid Glass" : "Turn on everywhere"}
          </Button>
          <p className="max-w-[26ch] text-footnote text-muted-foreground">Fine-tune style, wallpaper and refraction from the Liquid Glass button in the header.</p>
        </div>
      </div>
      <div className="relative isolate overflow-hidden rounded-[2rem] p-4 shadow-xl sm:p-6">
        <WallpaperCanvas kind="aurora" className="absolute inset-0 -z-10 size-full" />
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_11rem]">
          <GlassNotifications notifications={heroNotifications} onOpen={(item) => toast(`${item.app} opened`)} className="max-w-none" />
          <div className="hidden flex-col gap-4 sm:flex">
            <GlassCalendarWidget />
          </div>
          <GlassWeatherWidget className="max-w-none sm:col-span-2" />
          <GlassTabBar items={tabs} value={tab} onValueChange={setTab} action={{ label: "Search", icon: <Search />, onSelect: () => toast("Search opened") }} className="sm:col-span-2" />
        </div>
      </div>
    </div>
  );
}
