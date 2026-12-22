"use client";

import type { ReactNode } from "react";
import { BatteryCharging, Cloud, CloudRain, CloudSun, Headphones, Laptop, Smartphone, Sun, Watch } from "lucide-react";
import { cn } from "@/lib/utils";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";

const widgetOptics = { thickness: 24, bevel: 22, frost: 4, tint: 0.2 };

function Widget({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <GlassSurface radius={26} optics={widgetOptics} role="group" aria-label={label} className={cn("flex aspect-square w-full max-w-44 flex-col p-4", className)}>
      {children}
    </GlassSurface>
  );
}

const conditionIcons = { sun: Sun, partly: CloudSun, cloud: Cloud, rain: CloudRain } as const;

export type GlassWeatherHour = { time: string; temperature: number; condition: keyof typeof conditionIcons };

type GlassWeatherWidgetProps = {
  city?: string;
  temperature?: number;
  condition?: keyof typeof conditionIcons;
  summary?: string;
  high?: number;
  low?: number;
  hours?: ReadonlyArray<GlassWeatherHour>;
  className?: string;
};

const defaultHours: ReadonlyArray<GlassWeatherHour> = [
  { time: "Now", temperature: 72, condition: "partly" },
  { time: "2PM", temperature: 74, condition: "sun" },
  { time: "3PM", temperature: 73, condition: "sun" },
  { time: "4PM", temperature: 70, condition: "cloud" },
];

function GlassWeatherWidget({ city = "San Francisco", temperature = 72, condition = "partly", summary = "Partly cloudy", high = 75, low = 58, hours = defaultHours, className }: GlassWeatherWidgetProps) {
  const Icon = conditionIcons[condition];
  return (
    <Widget label={`Weather in ${city}`} className={cn("max-w-80 aspect-auto", className)}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col">
          <span className="text-body-sm font-semibold">{city}</span>
          <span className="text-[2.75rem] font-light leading-none tracking-tight tabular-nums">{temperature}°</span>
        </div>
        <Icon className="size-7 text-fenix-amber-9" aria-hidden="true" />
      </div>
      <p className="mt-2 text-caption font-medium">{summary}</p>
      <p className="text-caption text-foreground">
        H:{high}° L:{low}°
      </p>
      <ul className="mt-3 grid grid-cols-4 gap-1 border-t border-white/25 pt-3 text-center dark:border-white/10">
        {hours.map((hour) => {
          const HourIcon = conditionIcons[hour.condition];
          return (
            <li key={hour.time} className="flex flex-col items-center gap-1 text-caption">
              <span className="text-foreground">{hour.time}</span>
              <HourIcon className="size-4 text-fenix-amber-9" aria-label={hour.condition} />
              <span className="font-medium tabular-nums">{hour.temperature}°</span>
            </li>
          );
        })}
      </ul>
    </Widget>
  );
}

export type GlassCalendarEvent = { time: string; title: string; color: string };

type GlassCalendarWidgetProps = {
  weekday?: string;
  day?: number;
  events?: ReadonlyArray<GlassCalendarEvent>;
  className?: string;
};

const defaultEvents: ReadonlyArray<GlassCalendarEvent> = [
  { time: "10:00 AM", title: "Design review", color: "bg-fenix-blue-9" },
  { time: "1:30 PM", title: "Lunch with Maya", color: "bg-fenix-orange-9" },
  { time: "4:00 PM", title: "Glass workshop", color: "bg-fenix-green-9" },
];

function GlassCalendarWidget({ weekday = "Monday", day = 30, events = defaultEvents, className }: GlassCalendarWidgetProps) {
  return (
    <Widget label={`Calendar, ${weekday} ${day}`} className={cn("aspect-auto min-h-44", className)}>
      <span className="text-caption font-semibold uppercase tracking-wide text-danger-text">{weekday}</span>
      <span className="text-[2.5rem] font-light leading-tight tabular-nums">{day}</span>
      <ul className="mt-auto flex flex-col gap-1.5">
        {events.slice(0, 3).map((event) => (
          <li key={`${event.time}-${event.title}`} className="flex gap-2">
            <span aria-hidden="true" className={cn("w-1 shrink-0 rounded-full", event.color)} />
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-caption font-medium">{event.title}</span>
              <span className="text-[0.6875rem] leading-tight text-foreground">{event.time}</span>
            </span>
          </li>
        ))}
      </ul>
    </Widget>
  );
}

export type GlassStock = { symbol: string; name: string; price: number; change: number; points: ReadonlyArray<number> };

type GlassStocksWidgetProps = {
  stocks?: ReadonlyArray<GlassStock>;
  className?: string;
};

const defaultStocks: ReadonlyArray<GlassStock> = [
  { symbol: "AAPL", name: "Apple", price: 231.4, change: 1.24, points: [4, 5, 4.6, 5.4, 5.2, 6.1, 6.4] },
  { symbol: "NVDA", name: "Nvidia", price: 138.9, change: -0.86, points: [6.2, 5.8, 6, 5.1, 5.4, 4.8, 4.6] },
  { symbol: "KO", name: "Coca-Cola", price: 62.4, change: 0.31, points: [5, 5.1, 4.9, 5.2, 5.3, 5.2, 5.5] },
];

function Sparkline({ points, up }: { points: ReadonlyArray<number>; up: boolean }) {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;
  const path = points.map((point, index) => `${(index / Math.max(points.length - 1, 1)) * 48},${18 - ((point - min) / span) * 16}`).join(" ");
  return (
    <svg viewBox="0 0 48 20" className="h-5 w-12 shrink-0" aria-hidden="true">
      <polyline points={path} fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={up ? "stroke-fenix-green-9" : "stroke-fenix-red-9"} />
    </svg>
  );
}

function GlassStocksWidget({ stocks = defaultStocks, className }: GlassStocksWidgetProps) {
  return (
    <Widget label="Stocks" className={cn("max-w-80 aspect-auto", className)}>
      <span className="text-caption font-semibold text-foreground">Stocks</span>
      <ul className="mt-2 flex flex-col divide-y divide-white/25 dark:divide-white/10">
        {stocks.map((stock) => {
          const up = stock.change >= 0;
          return (
            <li key={stock.symbol} className="flex items-center gap-3 py-2">
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-body-sm font-semibold">{stock.symbol}</span>
                <span className="truncate text-caption text-foreground">{stock.name}</span>
              </span>
              <Sparkline points={stock.points} up={up} />
              <span className="flex w-16 flex-col items-end">
                <span className="text-body-sm font-medium tabular-nums">{stock.price.toFixed(2)}</span>
                <span className={cn("rounded-md px-1 text-caption font-medium tabular-nums", up ? "bg-success text-success-foreground" : "bg-destructive text-destructive-foreground")}>
                  {up ? "+" : ""}
                  {stock.change.toFixed(2)}%
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </Widget>
  );
}

const deviceIcons = { phone: Smartphone, watch: Watch, laptop: Laptop, headphones: Headphones } as const;

export type GlassDevice = { name: string; kind: keyof typeof deviceIcons; level: number; charging?: boolean };

type GlassBatteryWidgetProps = {
  devices?: ReadonlyArray<GlassDevice>;
  className?: string;
};

const defaultDevices: ReadonlyArray<GlassDevice> = [
  { name: "iPhone", kind: "phone", level: 82, charging: true },
  { name: "Watch", kind: "watch", level: 46 },
  { name: "MacBook", kind: "laptop", level: 64 },
  { name: "Headphones", kind: "headphones", level: 18 },
];

function Ring({ level, low, children }: { level: number; low: boolean; children: ReactNode }) {
  const radius = 18;
  const length = 2 * Math.PI * radius;
  return (
    <span className="relative flex size-12 items-center justify-center">
      <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="22" cy="22" r={radius} fill="none" strokeWidth="4" className="stroke-foreground/15" />
        <circle cx="22" cy="22" r={radius} fill="none" strokeWidth="4" strokeLinecap="round" strokeDasharray={length} strokeDashoffset={length * (1 - level / 100)} className={low ? "stroke-fenix-red-9" : "stroke-fenix-green-9"} />
      </svg>
      {children}
    </span>
  );
}

function GlassBatteryWidget({ devices = defaultDevices, className }: GlassBatteryWidgetProps) {
  return (
    <Widget label="Batteries" className={cn("max-w-80 aspect-auto", className)}>
      <span className="text-caption font-semibold text-foreground">Batteries</span>
      <ul className="mt-3 grid grid-cols-4 gap-2">
        {devices.slice(0, 4).map((device) => {
          const Icon = deviceIcons[device.kind];
          return (
            <li key={device.name} className="flex flex-col items-center gap-1.5">
              <Ring level={device.level} low={device.level <= 20}>
                {device.charging ? <BatteryCharging className="size-4.5" aria-hidden="true" /> : <Icon className="size-4.5" aria-hidden="true" />}
              </Ring>
              <span className="text-caption font-medium tabular-nums">{device.level}%</span>
              <span className="sr-only">
                {device.name}
                {device.charging ? ", charging" : ""}
              </span>
            </li>
          );
        })}
      </ul>
    </Widget>
  );
}

export { GlassBatteryWidget, GlassCalendarWidget, GlassStocksWidget, GlassWeatherWidget };
