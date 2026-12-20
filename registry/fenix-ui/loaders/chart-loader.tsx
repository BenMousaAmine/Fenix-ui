import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { LoaderFrame, type LoaderProps } from "@/registry/fenix-ui/loaders/loader-frame";

type Bar = { start: number; search: number; end: number };

const bars: ReadonlyArray<Bar> = [
  { start: 10, search: 68, end: 34 },
  { start: 18, search: 30, end: 54 },
  { start: 8, search: 76, end: 44 },
  { start: 22, search: 40, end: 68 },
  { start: 12, search: 82, end: 58 },
  { start: 16, search: 52, end: 94 },
  { start: 10, search: 90, end: 76 },
];

const highest = Math.max(...bars.map((bar) => bar.end));

const shift = (bar: Bar, height: number) => `${(bar.end - height) / 2}%`;

function ChartBar({ bar, index }: { bar: Bar; index: number }) {
  const style = {
    top: `${100 - bar.end}%`,
    animationDelay: `${index * 70}ms`,
    "--fenix-loader-a": shift(bar, bar.start),
    "--fenix-loader-b": shift(bar, bar.search),
  } as CSSProperties;
  return (
    <span className="relative h-full flex-1 overflow-hidden">
      <span className={cn("absolute inset-x-0 h-[200%] rounded-t-[1.6cqw] animate-[fenix-loader-bar_2.6s_infinite_backwards]", bar.end === highest ? "bg-primary" : "bg-foreground/25")} style={style} />
    </span>
  );
}

function ChartLoader({ label = "Reading the numbers", className }: LoaderProps) {
  return (
    <LoaderFrame name="chart" label={label} className={className}>
      <div className="absolute inset-x-[8%] bottom-[12%] top-[8%] flex gap-[3.5%] border-b border-border">
        {bars.map((bar, index) => (
          <ChartBar key={index} bar={bar} index={index} />
        ))}
      </div>
    </LoaderFrame>
  );
}

export { ChartLoader };
