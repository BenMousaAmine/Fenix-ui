"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Level = {
  material: string;
  family: string;
  use: string;
  support: string;
  refraction: boolean;
  span: string;
};

const levels: Level[] = [
  { material: "solid", family: "Content", use: "Cards, tables, forms, amounts, prices", support: "Everywhere", refraction: false, span: "lg:col-span-3" },
  { material: "tinted", family: "Content", use: "Sidebars, sticky headers, secondary panels", support: "Everywhere", refraction: false, span: "lg:col-span-3" },
  { material: "frosted-thin", family: "Overlay", use: "Bars over non-text content", support: "Chrome, Safari, Firefox", refraction: false, span: "lg:col-span-3" },
  { material: "frosted-regular", family: "Overlay", use: "Popovers, menus, dialogs, command palette", support: "Chrome, Safari, Firefox", refraction: false, span: "lg:col-span-3" },
  { material: "frosted-thick", family: "Overlay", use: "Text-heavy overlays, large sheets", support: "Chrome, Safari, Firefox", refraction: false, span: "lg:col-span-4" },
  { material: "liquid-regular", family: "Floating chrome", use: "Navbars, toolbars, tab bars, docks", support: "Refraction on Chrome and Edge, frosted elsewhere", refraction: true, span: "lg:col-span-4" },
  { material: "liquid-clear", family: "Over media", use: "Player controls, gallery overlays", support: "Refraction on Chrome and Edge, frosted elsewhere", refraction: true, span: "lg:col-span-4" },
];

function useRefractionState(): "on" | "off" | "pending" {
  const [state, setState] = useState<"on" | "off" | "pending">("pending");
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setState(root.dataset.refraction === "on" ? "on" : "off");
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["data-refraction"] });
    return () => observer.disconnect();
  }, []);
  return state;
}

export function Materials() {
  const refraction = useRefractionState();

  return (
    <div className="flex flex-col gap-4">
      <p className="text-body-sm text-muted-foreground" aria-live="polite">
        {refraction === "pending" && "Checking the browser…"}
        {refraction === "on" && "Refraction on: your browser shows real liquid glass."}
        {refraction === "off" &&
          "Refraction off: non-Chromium browser, reduced transparency or high contrast. Liquid levels fall back to frosted."}
      </p>
      <div className="relative isolate overflow-hidden rounded-4xl bg-[oklch(0.93_0.04_262)] p-4 sm:p-6 dark:bg-[oklch(0.22_0.05_262)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-16 top-8 size-72 rounded-full bg-[oklch(0.62_0.24_262)]" />
          <div className="absolute left-[38%] top-40 size-56 rounded-full bg-[oklch(0.66_0.24_340)]" />
          <div className="absolute -top-20 right-[12%] size-80 rounded-full bg-[oklch(0.78_0.14_200)]" />
          <div className="absolute -bottom-16 -right-10 size-56 rounded-full bg-[oklch(0.84_0.16_80)]" />
          <p className="absolute left-6 top-6 whitespace-nowrap text-display-sm text-foreground/85">
            Content behind the glass
            <br />
            Content behind the glass
            <br />
            Content behind the glass
            <br />
            Content behind the glass
            <br />
            Content behind the glass
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {levels.map((level) => (
            <article
              key={level.material}
              data-material={level.material}
              data-refraction={level.refraction ? "auto" : undefined}
              className={cn("flex min-h-44 flex-col gap-2 rounded-2xl p-4", level.span)}
            >
              <span className="font-mono text-caption uppercase tracking-wider opacity-75">{level.family}</span>
              <h3 className="text-title-sm">{level.material}</h3>
              <p className="text-body-sm font-medium">{level.use}</p>
              <span className="mt-auto text-caption opacity-80">{level.support}</span>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
