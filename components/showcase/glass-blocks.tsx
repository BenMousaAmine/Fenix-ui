"use client";

import { useState, type ReactNode } from "react";
import { AppWindow, Bell, Calculator, Calendar, Clock, Compass, FileText, Folder, Globe, Heart, Home, Image, Inbox, Library, MapPin, Music2, Phone, Search, Settings, Share, Star, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { CopyCommand } from "@/components/showcase/copy-command";
import { WallpaperCanvas } from "@/components/showcase/glass-desktop";
import { GlassBottomSheet } from "@/registry/fenix-ui/blocks/glass-bottom-sheet";
import { GlassFormatToolbar, type GlassFormat } from "@/registry/fenix-ui/blocks/glass-format-toolbar";
import { GlassNotifications, type GlassNotification } from "@/registry/fenix-ui/blocks/glass-notifications";
import { GlassPhotoCard } from "@/registry/fenix-ui/blocks/glass-photo-card";
import { GlassSidebar, type GlassSidebarSection } from "@/registry/fenix-ui/blocks/glass-sidebar";
import { GlassSpotlight, type GlassSpotlightItem } from "@/registry/fenix-ui/blocks/glass-spotlight";
import { GlassTabBar, type GlassTab } from "@/registry/fenix-ui/blocks/glass-tab-bar";
import { GlassBatteryWidget, GlassCalendarWidget, GlassStocksWidget, GlassWeatherWidget } from "@/registry/fenix-ui/blocks/glass-widgets";
import type { GlassWallpaper } from "@/registry/fenix-ui/effects/glass-scene";
import { toast } from "@/registry/fenix-ui/ui/toast";

function Stage({ name, title, description, wallpaper, wide = false, className, children }: { name: string; title: string; description: string; wallpaper: GlassWallpaper; wide?: boolean; className?: string; children: ReactNode }) {
  return (
    <article id={name} className={cn("flex min-w-0 scroll-mt-24 flex-col gap-3", wide && "lg:col-span-2")}>
      <div className={cn("relative isolate flex min-h-80 items-center justify-center overflow-hidden rounded-3xl p-4 sm:p-6", className)}>
        <WallpaperCanvas kind={wallpaper} className="absolute inset-0 -z-10 size-full" />
        {children}
      </div>
      <div className="flex flex-col gap-1 px-1">
        <h3 className="text-body font-semibold">{title}</h3>
        <p className="text-body-sm text-muted-foreground">{description}</p>
      </div>
      <div className="flex min-w-0 px-1">
        <CopyCommand command={`npx shadcn@latest add @fenix-ui/${name}`} />
      </div>
    </article>
  );
}

const tabs: ReadonlyArray<GlassTab> = [
  { id: "home", label: "Home", icon: <Home /> },
  { id: "explore", label: "Explore", icon: <Compass /> },
  { id: "library", label: "Library", icon: <Library />, badge: 2 },
  { id: "profile", label: "Profile", icon: <User /> },
];

const feed = ["Morning light over the bay", "A new set of glass widgets", "Five rules for readable glass", "Weekend playlist: slow waves", "Field notes from the studio"];

function TabBarDemo() {
  const [tab, setTab] = useState("home");
  return (
    <div className="relative h-[30rem] w-full max-w-sm overflow-hidden rounded-[2.5rem] border border-white/30 bg-white/10 shadow-xl dark:border-white/10 dark:bg-black/10">
      <div className="flex h-full flex-col gap-3 overflow-y-auto p-4 pb-28">
        <p className="px-1 pt-2 text-title font-semibold capitalize">{tab}</p>
        {feed.map((item, index) => (
          <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/55 p-3 shadow-sm dark:bg-black/35">
            <span aria-hidden="true" className="size-12 shrink-0 rounded-xl" style={{ background: `linear-gradient(135deg, oklch(0.7 0.16 ${200 + index * 40}), oklch(0.55 0.2 ${260 + index * 30}))` }} />
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-body-sm font-medium">{item}</span>
              <span className="text-caption text-foreground/60">{index + 2} min read</span>
            </span>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-3 bottom-3">
        <GlassTabBar items={tabs} value={tab} onValueChange={setTab} action={{ label: "Search", icon: <Search />, onSelect: () => toast("Search opened") }} />
      </div>
    </div>
  );
}

const sidebarSections: ReadonlyArray<GlassSidebarSection> = [
  {
    title: "Favorites",
    items: [
      { id: "recents", label: "Recents", icon: <Clock /> },
      { id: "applications", label: "Applications", icon: <AppWindow /> },
      { id: "documents", label: "Documents", icon: <FileText />, count: 128 },
      { id: "downloads", label: "Downloads", icon: <Folder />, count: 12 },
    ],
  },
  {
    title: "Locations",
    items: [
      { id: "icloud", label: "iCloud Drive", icon: <Globe /> },
      { id: "shared", label: "Shared", icon: <Share /> },
    ],
  },
  {
    title: "Tags",
    items: [
      { id: "starred", label: "Starred", icon: <Star />, count: 7 },
      { id: "liked", label: "Liked", icon: <Heart /> },
    ],
  },
];

function SidebarDemo() {
  const [value, setValue] = useState("documents");
  return (
    <div className="flex w-full items-stretch gap-4">
      <GlassSidebar sections={sidebarSections} value={value} onValueChange={setValue} className="shrink-0" />
      <div className="hidden flex-1 flex-col gap-3 rounded-3xl bg-white/60 p-5 shadow-lg sm:flex dark:bg-black/40">
        <p className="text-title-sm capitalize">{value}</p>
        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: 6 }, (_, index) => (
            <span key={index} className="flex flex-col items-center gap-1.5 text-caption text-foreground/70">
              <FileText className="size-9 text-primary" aria-hidden="true" />
              File {index + 1}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const spotlightItems: ReadonlyArray<GlassSpotlightItem> = [
  { id: "music", title: "Music", subtitle: "Application", group: "Applications", icon: <Music2 />, tile: "from-[oklch(0.7_0.22_15)] to-[oklch(0.58_0.24_350)] text-white" },
  { id: "photos", title: "Photos", subtitle: "Application", group: "Applications", icon: <Image />, tile: "from-[oklch(0.8_0.15_160)] to-[oklch(0.62_0.17_190)] text-white" },
  { id: "calculator", title: "Calculator", subtitle: "Application", group: "Applications", icon: <Calculator />, tile: "from-[oklch(0.5_0.02_262)] to-[oklch(0.3_0.02_262)] text-white" },
  { id: "glass-notes", title: "Glass guidelines.pdf", subtitle: "Documents · Edited today", group: "Documents", icon: <FileText />, tile: "from-[oklch(0.72_0.15_25)] to-[oklch(0.6_0.2_25)] text-white" },
  { id: "launch", title: "Launch plan", subtitle: "Notes · Yesterday", group: "Documents", icon: <FileText />, tile: "from-[oklch(0.92_0.12_95)] to-[oklch(0.82_0.15_85)] text-fenix-gray-12" },
  { id: "settings", title: "Open System Settings", subtitle: "Action", group: "Actions", icon: <Settings />, tile: "from-[oklch(0.75_0.01_262)] to-[oklch(0.55_0.01_262)] text-white" },
  { id: "call", title: "Call Maya", subtitle: "Action · Phone", group: "Actions", icon: <Phone />, tile: "from-[oklch(0.8_0.2_145)] to-[oklch(0.62_0.19_150)] text-white" },
];

const notifications: ReadonlyArray<GlassNotification> = [
  { id: "n1", app: "Messages", icon: <Inbox />, tile: "from-[oklch(0.8_0.2_145)] to-[oklch(0.62_0.19_150)] text-white", title: "Maya Chen", body: "The new glass widgets look amazing on the dunes wallpaper!", time: "now" },
  { id: "n2", app: "Calendar", icon: <Calendar />, tile: "from-white to-[oklch(0.94_0.01_262)] text-fenix-red-9", title: "Design review in 10 minutes", body: "Glass room · 3rd floor", time: "9m ago" },
  { id: "n3", app: "Mail", icon: <Bell />, tile: "from-[oklch(0.72_0.15_240)] to-[oklch(0.55_0.2_262)] text-white", title: "Your invoice is ready", body: "November invoice from Nimbus for $240.00", time: "1h ago" },
  { id: "n4", app: "Photos", icon: <Image />, tile: "from-[oklch(0.8_0.15_160)] to-[oklch(0.62_0.17_190)] text-white", title: "New memory", body: "Weekend at the lake, 24 photos", time: "3h ago" },
];

const sampleText = "Liquid glass works when there is something behind it. Keep text on a minimum tint, use one glass layer at a time and let the material turn solid when people ask for less transparency.";

function FormatDemo() {
  const [format, setFormat] = useState<GlassFormat>({ marks: ["bold"], align: "left", list: false });
  const has = (mark: GlassFormat["marks"][number]) => format.marks.includes(mark);
  const textClass = cn(has("bold") && "font-semibold", has("italic") && "italic", has("underline") && "underline", has("strike") && "line-through", { left: "text-left", center: "text-center", right: "text-right" }[format.align]);
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-4">
      <GlassFormatToolbar value={format} onValueChange={setFormat} onLink={() => toast("Link added")} onAssist={() => toast("Rewriting the selection")} />
      <div className="w-full rounded-3xl bg-white/70 p-5 text-body-sm leading-relaxed shadow-lg dark:bg-black/45">
        {format.list ? (
          <ul className={cn("list-disc space-y-1 pl-5", textClass)}>
            {sampleText.split(". ").map((sentence) => (
              <li key={sentence}>{sentence.replace(/\.$/, "")}.</li>
            ))}
          </ul>
        ) : (
          <p className={textClass}>{sampleText}</p>
        )}
      </div>
    </div>
  );
}

function SheetDemo() {
  return (
    <div className="relative h-[34rem] w-full max-w-sm overflow-hidden rounded-[2.5rem] border border-white/30 shadow-xl dark:border-white/10">
      <WallpaperCanvas kind="aurora" className="absolute inset-0 size-full" />
      <span className="absolute left-1/2 top-[30%] flex -translate-x-1/2 flex-col items-center" aria-hidden="true">
        <span className="flex size-10 items-center justify-center rounded-full bg-fenix-red-9 text-white shadow-lg ring-4 ring-white/70">
          <MapPin className="size-5" />
        </span>
      </span>
      <GlassBottomSheet title="Glass Pavilion" subtitle="Museum · 0.4 mi · Open until 6 PM">
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-2">
            {["Directions", "Call", "Website"].map((action, index) => (
              <button key={action} type="button" onClick={() => toast(`${action} selected`)} className={cn("fenix-press rounded-2xl px-2 py-2.5 text-caption font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring/50", index === 0 ? "bg-primary text-primary-foreground" : "bg-white/35 ring-1 ring-white/40 dark:bg-white/10 dark:ring-white/10")}>
                {action}
              </button>
            ))}
          </div>
          <dl className="grid grid-cols-3 gap-2 text-center">
            {[
              ["Rating", "4.8"],
              ["Price", "$18"],
              ["Hours", "9–6"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-white/25 p-2 dark:bg-white/8">
                <dt className="text-caption text-foreground/60">{label}</dt>
                <dd className="text-body font-semibold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-body-sm text-foreground/80">A pavilion of curved glass on the water. Drag the handle, or focus it and use the arrow keys, to switch between peek, half and full height.</p>
          <p className="text-body-sm text-foreground/80">Inside: a permanent collection of blown glass, a rooftop terrace and a café that looks out over the bay.</p>
        </div>
      </GlassBottomSheet>
    </div>
  );
}

const sunsetPhoto = (
  <div className="size-full" style={{ background: "radial-gradient(circle at 70% 35%, oklch(0.95 0.1 80) 0 9%, transparent 9.5%), linear-gradient(180deg, oklch(0.55 0.16 300) 0%, oklch(0.72 0.17 20) 52%, oklch(0.4 0.1 262) 52.4%, oklch(0.25 0.06 262) 100%)" }} />
);

export function GlassBlocks() {
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <Stage name="glass-tab-bar" title="Tab bar" description="A floating capsule with a glass lens that slides to the active tab, plus a separate search button. Arrow keys move between tabs." wallpaper="aurora">
        <TabBarDemo />
      </Stage>
      <Stage name="glass-sidebar" title="Sidebar" description="A sidebar that floats over the desktop, with sections, counts and a highlighted current item." wallpaper="dusk">
        <SidebarDemo />
      </Stage>
      <Stage name="glass-spotlight" title="Spotlight search" description="Type to filter, use the arrows to move and Enter to open. Results are grouped and the list is a real listbox." wallpaper="type" wide className="items-start pt-10">
        <GlassSpotlight items={spotlightItems} onSelect={(item) => toast(`${item.title} opened`)} />
      </Stage>
      <Stage name="glass-widgets" title="Widgets" description="Weather, calendar, stocks and batteries. Each one takes its data as props." wallpaper="dusk" wide>
        <div className="grid w-full max-w-4xl grid-cols-2 items-start gap-4 lg:grid-cols-[1.3fr_1fr_1.3fr_1.3fr]">
          <GlassWeatherWidget className="max-w-none" />
          <GlassCalendarWidget className="max-w-none" />
          <GlassStocksWidget className="max-w-none" />
          <GlassBatteryWidget className="max-w-none" />
        </div>
      </Stage>
      <Stage name="glass-notifications" title="Notification stack" description="Cards stack up like on a lock screen. Select the stack to expand it, hover a card to dismiss it." wallpaper="aurora">
        <GlassNotifications notifications={notifications} onOpen={(item) => toast(`${item.app} opened`)} />
      </Stage>
      <Stage name="glass-format-toolbar" title="Formatting toolbar" description="A floating toolbar with marks, alignment and lists. The text below follows every change." wallpaper="aurora">
        <FormatDemo />
      </Stage>
      <Stage name="glass-bottom-sheet" title="Bottom sheet" description="Three heights, peek, half and full, with a drag handle that snaps to the nearest one." wallpaper="dusk">
        <SheetDemo />
      </Stage>
      <Stage name="glass-photo-card" title="Photo card" description="A glass caption over a photo, with location, author and a like button. Pass your own image as the photo." wallpaper="type">
        <div className="grid w-full max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
          <GlassPhotoCard title="Lake at dusk" location="Lake Tahoe" author="Maya Chen" likes={1284} badge="4K" />
          <GlassPhotoCard title="Golden hour" location="Big Sur" author="Leo Park" likes={862} photo={sunsetPhoto} />
        </div>
      </Stage>
    </div>
  );
}
