"use client";

import { useMemo, useRef } from "react";
import DottedMap from "dotted-map";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export type MapPlace = { lat: number; lng: number; label: string };
export type MapRoute = { from: MapPlace; to: MapPlace };

const newYork = { lat: 40.71, lng: -74.0, label: "New York" };

const demoRoutes: ReadonlyArray<MapRoute> = [
  { from: newYork, to: { lat: 51.51, lng: -0.13, label: "London" } },
  { from: newYork, to: { lat: -23.55, lng: -46.63, label: "São Paulo" } },
  { from: newYork, to: { lat: 25.2, lng: 55.27, label: "Dubai" } },
  { from: newYork, to: { lat: 1.35, lng: 103.82, label: "Singapore" } },
  { from: newYork, to: { lat: 35.68, lng: 139.69, label: "Tokyo" } },
  { from: newYork, to: { lat: -33.87, lng: 151.21, label: "Sydney" } },
  { from: newYork, to: { lat: 6.52, lng: 3.38, label: "Lagos" } },
];

const HEIGHT = 50;
let cached: { map: DottedMap; points: ReturnType<DottedMap["getPoints"]> } | null = null;

function world() {
  if (!cached) {
    const map = new DottedMap({ height: HEIGHT, grid: "diagonal" });
    cached = { map, points: map.getPoints() };
  }
  return cached;
}

type WorldMapProps = {
  routes?: ReadonlyArray<MapRoute>;
  label?: string;
  className?: string;
};

function WorldMap({ routes = demoRoutes, label = "Map of offices and connections", className }: WorldMapProps) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();
  const { map, points } = world();
  const width = map.image.width;
  const height = map.image.height;

  const paths = useMemo(
    () =>
      routes.map((route) => {
        const from = map.getPin({ lat: route.from.lat, lng: route.from.lng });
        const to = map.getPin({ lat: route.to.lat, lng: route.to.lng });
        const lift = Math.min(18, Math.hypot(to.x - from.x, to.y - from.y) * 0.35);
        const cx = (from.x + to.x) / 2;
        const cy = Math.min(from.y, to.y) - lift;
        return { route, from, to, d: `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}` };
      }),
    [map, routes],
  );

  const places = Array.from(new Map(paths.flatMap((path) => [[path.route.from.label, path.from] as const, [path.route.to.label, path.to] as const])).entries());

  return (
    <figure data-slot="world-map" className={cn("relative w-full", className)}>
      <svg ref={ref} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${label}: ${places.map(([name]) => name).join(", ")}`} className="h-auto w-full">
        <defs>
          <linearGradient id="fenix-route" x1="0" x2="1">
            <stop offset="0" stopColor="var(--primary)" stopOpacity="0" />
            <stop offset="0.3" stopColor="var(--primary)" />
            <stop offset="1" stopColor="var(--fenix-pink-9)" />
          </linearGradient>
        </defs>
        {points.map((point) => (
          <circle key={`${point.x}-${point.y}`} cx={point.x} cy={point.y} r={0.22} className="fill-fenix-gray-7" />
        ))}
        {paths.map((path, index) => (
          <motion.path
            key={path.route.to.label}
            d={path.d}
            fill="none"
            stroke="url(#fenix-route)"
            strokeWidth={0.28}
            strokeLinecap="round"
            initial={reduce ? false : { pathLength: 0 }}
            animate={inView || reduce ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 1.4, delay: index * 0.18, ease: [0.32, 0.72, 0, 1] }}
          />
        ))}
        {places.map(([name, point]) => (
          <g key={name}>
            {!reduce && (
              <circle cx={point.x} cy={point.y} r={0.6} className="fill-primary/40">
                <animate attributeName="r" values="0.5;1.6;0.5" dur="2.4s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.7;0;0.7" dur="2.4s" repeatCount="indefinite" />
              </circle>
            )}
            <circle cx={point.x} cy={point.y} r={0.5} className="fill-primary" />
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-caption text-muted-foreground">
        {places.map(([name]) => (
          <span key={name} className="flex items-center gap-1.5">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
            {name}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

export { WorldMap };
