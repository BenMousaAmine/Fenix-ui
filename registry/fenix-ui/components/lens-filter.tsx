"use client";

import { useEffect } from "react";
import { REFRACTION_BLOCKING_QUERIES, syncRefraction, syncSurface } from "@/registry/fenix-ui/lib/refraction";

const LENS_MAP =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='x' x2='1'%3E%3Cstop offset='0' stop-color='%23000'/%3E%3Cstop offset='1' stop-color='%23f00'/%3E%3C/linearGradient%3E%3ClinearGradient id='y' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23000'/%3E%3Cstop offset='1' stop-color='%230f0'/%3E%3C/linearGradient%3E%3Cfilter id='b' x='-20%25' y='-20%25' width='140%25' height='140%25'%3E%3CfeGaussianBlur stdDeviation='5'/%3E%3C/filter%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23x)'/%3E%3Crect width='100' height='100' fill='url(%23y)' style='mix-blend-mode:screen'/%3E%3Crect x='12' y='12' width='76' height='76' rx='16' fill='%23808000' filter='url(%23b)'/%3E%3C/svg%3E";

const SURFACE_SELECTOR = '[data-material^="liquid"][data-refraction]';

export function LensFilter() {
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => syncRefraction(root);
    const queries = REFRACTION_BLOCKING_QUERIES.map((query) => window.matchMedia(query));
    sync();
    queries.forEach((query) => query.addEventListener("change", sync));

    const rootObserver = new MutationObserver(sync);
    rootObserver.observe(root, { attributes: true, attributeFilter: ["data-transparency"] });

    const sizeObserver = new ResizeObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target instanceof HTMLElement) syncSurface(entry.target);
      });
    });
    const track = () => {
      document.querySelectorAll<HTMLElement>(SURFACE_SELECTOR).forEach((element) => sizeObserver.observe(element));
    };
    track();
    const treeObserver = new MutationObserver(track);
    treeObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      queries.forEach((query) => query.removeEventListener("change", sync));
      rootObserver.disconnect();
      sizeObserver.disconnect();
      treeObserver.disconnect();
    };
  }, []);

  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: "absolute" }}>
      <filter
        id="fenix-lens-regular"
        x="0"
        y="0"
        width="1"
        height="1"
        primitiveUnits="objectBoundingBox"
        colorInterpolationFilters="sRGB"
      >
        <feImage href={LENS_MAP} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale="0.08" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter
        id="fenix-lens-clear"
        x="0"
        y="0"
        width="1"
        height="1"
        primitiveUnits="objectBoundingBox"
        colorInterpolationFilters="sRGB"
      >
        <feImage href={LENS_MAP} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale="0.11" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
