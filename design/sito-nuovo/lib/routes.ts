"use client";

import { useSyncExternalStore } from "react";

const routes = ["home", "docs", "docs-installation", "docs-claude-code", "docs-theming", "docs-liquid-glass", "docs-accessibility", "components", "button", "unchanged"] as const;

type Route = (typeof routes)[number];

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function readRoute(): Route {
  const name = window.location.hash.slice(1);
  return routes.find((route) => route === name) ?? "home";
}

function useRoute(): Route {
  return useSyncExternalStore(subscribe, readRoute, (): Route => "home");
}

function goTo(route: Route) {
  window.location.hash = route;
}

export { goTo, useRoute };
export type { Route };
