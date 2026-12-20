import type { ReactNode } from "react";
import { BalanceLoader } from "@/registry/fenix-ui/loaders/balance-loader";
import { CalendarLoader } from "@/registry/fenix-ui/loaders/calendar-loader";
import { ChartLoader } from "@/registry/fenix-ui/loaders/chart-loader";
import { ParcelLoader } from "@/registry/fenix-ui/loaders/parcel-loader";
import { RouteLoader } from "@/registry/fenix-ui/loaders/route-loader";
import { WritingLoader } from "@/registry/fenix-ui/loaders/writing-loader";

const loaders: ReadonlyArray<{ name: string; title: string; loader: ReactNode }> = [
  { name: "balance-loader", title: "Banking and finance", loader: <BalanceLoader /> },
  { name: "parcel-loader", title: "Shops and orders", loader: <ParcelLoader /> },
  { name: "writing-loader", title: "AI and writing", loader: <WritingLoader /> },
  { name: "chart-loader", title: "Analytics", loader: <ChartLoader /> },
  { name: "route-loader", title: "Delivery and travel", loader: <RouteLoader /> },
  { name: "calendar-loader", title: "Bookings and calendars", loader: <CalendarLoader /> },
];

export function EffectsLoaders() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {loaders.map(({ name, title, loader }) => (
        <div key={name} className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-body-sm font-medium">{title}</p>
            <code className="font-mono text-caption text-muted-foreground">@fenix-ui/{name}</code>
          </div>
          <div className="flex min-h-56 flex-1 items-center justify-center [--loader-size:13rem]">{loader}</div>
        </div>
      ))}
    </div>
  );
}
