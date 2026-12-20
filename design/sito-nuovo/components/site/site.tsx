"use client";

import { useEffect, useState } from "react";
import { Accessibility } from "@/components/docs/accessibility";
import { ClaudeCode } from "@/components/docs/claude-code";
import { Installation } from "@/components/docs/installation";
import { Introduction } from "@/components/docs/introduction";
import { LiquidGlassDocs } from "@/components/docs/liquid-glass";
import { Theming } from "@/components/docs/theming";
import { ButtonPage } from "@/components/library/button-page";
import { ComponentIndex } from "@/components/library/component-index";
import { LookPanel } from "@/components/look/look-panel";
import { Pieces } from "@/components/sections/pieces";
import { TakeHome } from "@/components/sections/take-home";
import { Templates } from "@/components/sections/templates";
import { Trades } from "@/components/sections/trades";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { Unchanged } from "@/components/site/unchanged";
import { Wall } from "@/components/wall/wall";
import { useRoute, type Route } from "@/lib/routes";
import { cn } from "@/lib/utils";

function Landing() {
  return (
    <>
      <Wall />
      <Trades />
      <Pieces />
      <Templates />
      <TakeHome />
    </>
  );
}

function Page({ route, panelOpen, onOpenPanel }: { route: Route; panelOpen: boolean; onOpenPanel: () => void }) {
  switch (route) {
    case "docs":
      return <Introduction />;
    case "docs-installation":
      return <Installation />;
    case "docs-claude-code":
      return <ClaudeCode />;
    case "docs-theming":
      return <Theming panelOpen={panelOpen} onOpenPanel={onOpenPanel} />;
    case "docs-liquid-glass":
      return <LiquidGlassDocs />;
    case "docs-accessibility":
      return <Accessibility />;
    case "components":
      return <ComponentIndex />;
    case "button":
      return <ButtonPage />;
    case "unchanged":
      return <Unchanged />;
    default:
      return <Landing />;
  }
}

function usePanel(route: Route) {
  const home = route === "home";
  const [openOnHome, setOpenOnHome] = useState(true);
  const [openElsewhere, setOpenElsewhere] = useState(false);
  const open = home ? openOnHome : openElsewhere;
  const setOpen = home ? setOpenOnHome : setOpenElsewhere;
  return { open, setOpen };
}

export function Site() {
  const route = useRoute();
  const panel = usePanel(route);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  return (
    <>
      <SiteHeader route={route} panelOpen={panel.open} onTogglePanel={() => panel.setOpen(!panel.open)} />
      <div className={cn("grid grid-cols-[minmax(0,1fr)]", panel.open && "xl:grid-cols-[minmax(0,1fr)_18rem]")}>
        <div className="@container min-w-0">
          <main>
            <Page route={route} panelOpen={panel.open} onOpenPanel={() => panel.setOpen(true)} />
          </main>
          <SiteFooter />
        </div>
        {panel.open && (
          <div className="max-xl:hidden">
            <LookPanel onClose={() => panel.setOpen(false)} />
          </div>
        )}
      </div>
    </>
  );
}
