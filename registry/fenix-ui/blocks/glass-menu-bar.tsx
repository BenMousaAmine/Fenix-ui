"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { BatteryMedium, Search, Wifi } from "lucide-react";
import { cn } from "@/lib/utils";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";

function subscribe(onChange: () => void): () => void {
  const timer = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(timer);
}

function useMinute(): number {
  return useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / 60_000),
    () => 0,
  );
}

const clock = new Intl.DateTimeFormat("en-US", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const hours = new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit" });

type GlassMenuBarProps = {
  app?: string;
  menus?: ReadonlyArray<string>;
  logo?: ReactNode;
  battery?: number;
  onMenu?: (menu: string) => void;
  onSearch?: () => void;
  className?: string;
};

function GlassMenuBar({ app = "Notes", menus = ["File", "Edit", "View", "Window", "Help"], logo, battery = 82, onMenu, onSearch, className }: GlassMenuBarProps) {
  const minute = useMinute();
  return (
    <GlassSurface radius={16} optics={{ thickness: 14, bevel: 12, frost: 3, tint: 0.2, dispersion: 0.2 }} className={cn("flex h-10 w-full items-center gap-1 px-3 text-body-sm", className)}>
      <nav aria-label="App menu" className="flex min-w-0 items-center gap-0.5">
        {logo && <span className="mr-1 flex size-6 items-center justify-center [&_svg]:size-4">{logo}</span>}
        <span className="px-2 font-semibold">{app}</span>
        <span className="hidden min-w-0 items-center gap-0.5 sm:flex">
          {menus.map((menu) =>
            onMenu ? (
              <button key={menu} type="button" onClick={() => onMenu(menu)} className="rounded-md px-2 py-0.5 text-foreground/85 outline-none hover:bg-foreground/10 focus-visible:ring-3 focus-visible:ring-ring/50">
                {menu}
              </button>
            ) : (
              <span key={menu} className="px-2 py-0.5 text-foreground/85">
                {menu}
              </span>
            ),
          )}
        </span>
      </nav>
      <div className="ml-auto flex shrink-0 items-center gap-3 text-foreground/85">
        <span className="hidden items-center gap-1 tabular-nums sm:flex">
          <BatteryMedium className="size-4.5" aria-hidden="true" />
          <span className="sr-only">Battery at</span>
          {battery}%
        </span>
        <span className="flex items-center">
          <Wifi className="size-4" aria-hidden="true" />
          <span className="sr-only">Wi-Fi connected</span>
        </span>
        {onSearch && (
          <button type="button" aria-label="Search" onClick={onSearch} className="rounded-md p-0.5 outline-none hover:bg-foreground/10 focus-visible:ring-3 focus-visible:ring-ring/50">
            <Search className="size-4" />
          </button>
        )}
        <time className="text-right tabular-nums sm:min-w-[8.5rem]">
          <span className="hidden first-letter:uppercase sm:inline-block">{minute ? clock.format(new Date(minute * 60_000)) : ""}</span>
          <span className="sm:hidden">{minute ? hours.format(new Date(minute * 60_000)) : ""}</span>
        </time>
      </div>
    </GlassSurface>
  );
}

export { GlassMenuBar };
