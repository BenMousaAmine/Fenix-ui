"use client";

import { useState, type ReactNode } from "react";
import { BarChart3, Bell, Home, Inbox, Settings, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { WallpaperCanvas } from "@/components/showcase/glass-desktop";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";

const materials = [
  { id: "solid", name: "Solid", note: "No transparency. For long text and dense data." },
  { id: "frosted-regular", name: "Frosted", note: "Blur and grain. Sidebars and sticky bars." },
  { id: "liquid-regular", name: "Liquid", note: "Bends the background at the edges." },
  { id: "liquid-clear", name: "Clear", note: "Dark scrim, for controls over photos." },
  { id: "glass", name: "Glass", note: "Real refraction, dispersion and highlights." },
] as const;

export function GlassMaterialsCompare() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
      {materials.map((material) => (
        <figure key={material.id} className="flex flex-col gap-3">
          <div className="relative isolate flex h-48 items-center justify-center overflow-hidden rounded-3xl p-5">
            <WallpaperCanvas kind="lines" className="absolute inset-0 -z-10 size-full" />
            {material.id === "glass" ? (
              <GlassSurface radius={22} optics={{ thickness: 30, bevel: 24, frost: 1.5, tint: 0.1 }} className="size-full" />
            ) : (
              <div data-material={material.id} data-refraction={material.id.startsWith("liquid") ? "auto" : undefined} className="size-full rounded-[1.375rem]" />
            )}
          </div>
          <figcaption className="flex flex-col gap-0.5 px-1">
            <span className="flex items-baseline justify-between gap-2">
              <span className="text-body font-semibold">{material.name}</span>
              <span className="font-mono text-caption text-muted-foreground">{material.id}</span>
            </span>
            <span className="text-footnote text-muted-foreground">{material.note}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

const nav = [
  { label: "Home", icon: <Home /> },
  { label: "Inbox", icon: <Inbox /> },
  { label: "Customers", icon: <Users /> },
  { label: "Reports", icon: <BarChart3 /> },
  { label: "Settings", icon: <Settings /> },
];

const stats = [
  { label: "Revenue", value: "$38,900", change: "+9.3%" },
  { label: "Customers", value: "1,133", change: "+4.1%" },
  { label: "Churn", value: "1.9%", change: "-0.2 pt" },
];

const activity = ["Maya Chen upgraded to Business", "New invoice paid by Nimbus", "Leo Park invited 3 teammates", "Weekly report is ready"];

function Panel({ glass, radius = 22, className, children }: { glass: boolean; radius?: number; className?: string; children: ReactNode }) {
  if (glass) {
    return (
      <GlassSurface radius={radius} optics={{ thickness: 22, bevel: 18, frost: 5, tint: 0.24 }} className={className}>
        {children}
      </GlassSurface>
    );
  }
  return (
    <div className={cn("border border-fenix-gray-6 bg-fenix-gray-1 shadow-xs", className)} style={{ borderRadius: radius }}>
      {children}
    </div>
  );
}

function MiniApp({ glass }: { glass: boolean }) {
  return (
    <div className={cn("relative isolate flex h-full gap-3 p-3 text-fenix-gray-12", !glass && "bg-fenix-gray-2")}>
      {glass && <WallpaperCanvas kind="aurora" className="absolute inset-0 -z-10 size-full" />}
      <Panel glass={glass} className="hidden w-44 shrink-0 flex-col gap-1 p-2.5 sm:flex">
        <p className="px-2 pb-2 pt-1 text-body-sm font-semibold">Fenix Studio</p>
        {nav.map((item, index) => (
          <span key={item.label} className={cn("flex items-center gap-2 rounded-xl px-2 py-1.5 text-footnote [&_svg]:size-4", index === 0 ? (glass ? "bg-white/45 font-medium dark:bg-white/12" : "bg-fenix-gray-4 font-medium") : "opacity-80")}>
            {item.icon}
            {item.label}
          </span>
        ))}
      </Panel>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <Panel glass={glass} radius={18} className="flex items-center justify-between px-4 py-2.5">
          <span className="text-body-sm font-semibold">Overview</span>
          <Bell className="size-4 opacity-70" aria-hidden="true" />
        </Panel>
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat) => (
            <Panel key={stat.label} glass={glass} radius={18} className="flex flex-col gap-0.5 p-3">
              <span className="text-caption opacity-70">{stat.label}</span>
              <span className="text-body font-semibold tabular-nums">{stat.value}</span>
              <span className="text-caption font-medium text-fenix-green-11">{stat.change}</span>
            </Panel>
          ))}
        </div>
        <Panel glass={glass} className="flex flex-1 flex-col gap-2 p-4">
          <span className="text-body-sm font-semibold">Recent activity</span>
          {activity.map((item) => (
            <span key={item} className="flex items-center gap-2 text-footnote opacity-85">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-fenix-blue-9" />
              {item}
            </span>
          ))}
        </Panel>
      </div>
    </div>
  );
}

export function GlassBeforeAfter() {
  const [position, setPosition] = useState(38);
  return (
    <div className="relative h-[26rem] overflow-hidden rounded-3xl border border-border shadow-lg sm:h-[28rem]">
      <div className="absolute inset-0">
        <MiniApp glass={false} />
      </div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
        <MiniApp glass />
      </div>
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgb(0_0_0/0.35)]" style={{ left: `${position}%` }}>
        <span className="absolute left-1/2 top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-caption font-semibold text-fenix-gray-12 shadow-lg">⇆</span>
      </span>
      <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-fenix-gray-12/85 px-2.5 py-1 text-caption font-medium text-fenix-gray-1">Solid</span>
      <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-white/85 px-2.5 py-1 text-caption font-medium text-black">Liquid Glass</span>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label="Compare solid and liquid glass"
        className="absolute inset-0 size-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
