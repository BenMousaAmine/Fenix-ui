"use client";

import { useState, type ReactNode } from "react";
import { Bluetooth, Moon, Plane, Radio, Sun, Volume2, Wifi } from "lucide-react";
import { cn } from "@/lib/utils";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";
import { Slider } from "@/registry/fenix-ui/ui/slider";

type Toggle = { id: string; label: string; icon: ReactNode; on: boolean };

const startToggles: ReadonlyArray<Toggle> = [
  { id: "wifi", label: "Wi-Fi", icon: <Wifi />, on: true },
  { id: "bluetooth", label: "Bluetooth", icon: <Bluetooth />, on: true },
  { id: "sharing", label: "Sharing", icon: <Radio />, on: false },
  { id: "airplane", label: "Airplane mode", icon: <Plane />, on: false },
];

const tileOptics = { thickness: 22, bevel: 20, frost: 3, tint: 0.16 };

function Tile({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <GlassSurface radius={24} optics={tileOptics} className={cn("min-w-0 p-3", className)}>
      {children}
    </GlassSurface>
  );
}

function GlassControlCenter({ className }: { className?: string }) {
  const [toggles, setToggles] = useState(startToggles);
  const [focus, setFocus] = useState(false);
  const [brightness, setBrightness] = useState(72);
  const [volume, setVolume] = useState(45);
  const value = (next: number | readonly number[]) => (Array.isArray(next) ? (next[0] ?? 0) : (next as number));

  return (
    <section aria-label="Control center" className={cn("grid w-full max-w-sm grid-cols-2 gap-3 [&>*]:min-w-0", className)}>
      <Tile className="grid grid-cols-2 gap-3">
        {toggles.map((toggle) => (
          <button
            key={toggle.id}
            type="button"
            aria-pressed={toggle.on}
            aria-label={toggle.label}
            onClick={() => setToggles((current) => current.map((entry) => (entry.id === toggle.id ? { ...entry, on: !entry.on } : entry)))}
            className={cn(
              "fenix-press flex aspect-square items-center justify-center rounded-full outline-none transition-[scale,background-color,color] duration-150 focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-5",
              toggle.on ? "bg-primary text-primary-foreground shadow-md" : "bg-foreground/10 text-foreground hover:bg-foreground/15",
            )}
          >
            {toggle.icon}
          </button>
        ))}
      </Tile>
      <div className="grid min-w-0 gap-3">
        <Tile className="flex items-center gap-3">
          <button
            type="button"
            aria-pressed={focus}
            onClick={() => setFocus((current) => !current)}
            className={cn(
              "fenix-press flex size-10 shrink-0 items-center justify-center rounded-full outline-none transition-[scale,background-color,color] duration-150 focus-visible:ring-3 focus-visible:ring-ring/50",
              focus ? "bg-fenix-indigo-9 text-white" : "bg-foreground/10 text-foreground",
            )}
          >
            <Moon className="size-5" aria-hidden="true" />
            <span className="sr-only">Do not disturb</span>
          </button>
          <span className="flex min-w-0 flex-col">
            <span className="text-body-sm font-medium leading-tight">Do not disturb</span>
            <span className="truncate text-caption text-foreground">{focus ? "On until tomorrow" : "Off"}</span>
          </span>
        </Tile>
        <Tile className="flex flex-col justify-center gap-1">
          <span className="text-caption text-foreground">Connected to</span>
          <span className="truncate text-body-sm font-medium">{toggles[0]?.on ? "Home · 5 GHz" : "No network"}</span>
        </Tile>
      </div>
      <Tile className="col-span-2 flex items-center gap-3">
        <Sun className="size-4.5 shrink-0 text-foreground/80" aria-hidden="true" />
        <Slider material="glass" value={brightness} onValueChange={(next) => setBrightness(value(next))} aria-label="Brightness" />
      </Tile>
      <Tile className="col-span-2 flex items-center gap-3">
        <Volume2 className="size-4.5 shrink-0 text-foreground/80" aria-hidden="true" />
        <Slider material="glass" value={volume} onValueChange={(next) => setVolume(value(next))} aria-label="Volume" />
      </Tile>
    </section>
  );
}

export { GlassControlCenter };
