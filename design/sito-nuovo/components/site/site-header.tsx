"use client";

import { useState } from "react";
import { Menu, Moon, Sun } from "lucide-react";
import { LookButton } from "@/components/look/look-panel";
import { useLook } from "@/components/look/look-provider";
import { SiteSearch } from "@/components/site/site-search";
import { Button, buttonVariants } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { repository } from "@/lib/library";
import type { Route } from "@/lib/routes";

type Section = "docs" | "components" | "other";

const links: ReadonlyArray<{ label: string; href: string; section: Section }> = [
  { label: "Docs", href: "#docs", section: "docs" },
  { label: "Components", href: "#components", section: "components" },
  { label: "Blocks", href: "#unchanged", section: "other" },
  { label: "Templates", href: "#unchanged", section: "other" },
  { label: "Effects", href: "#unchanged", section: "other" },
];

const menuLinks = [...links, { label: "GitHub", href: repository, section: "other" as const }];

function sectionOf(route: Route): Section | null {
  if (route.startsWith("docs")) return "docs";
  return route === "components" || route === "button" ? "components" : null;
}

function ModeToggle() {
  const { settings, toggleDark } = useLook();
  return (
    <Button variant="ghost" size="icon" data-mode-toggle aria-label={settings.dark ? "Switch to light" : "Switch to dark"} onClick={toggleDark} className="max-sm:hidden">
      {settings.dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </Button>
  );
}

function MobileMenu({ current }: { current: Section | null }) {
  const [open, setOpen] = useState(false);
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger aria-label="Open the menu" className={buttonVariants({ variant: "ghost", size: "icon", className: "lg:hidden" })}>
        <Menu aria-hidden="true" />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerTitle className="px-5 pt-2 text-title-sm">Fenix UI</DrawerTitle>
        <nav aria-label="Site" className="flex flex-col px-2 pb-6 pt-2">
          {menuLinks.map((link) => (
            <a key={link.label} href={link.href} aria-current={link.section === current ? "page" : undefined} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded-lg px-3 text-body aria-[current=page]:bg-accent aria-[current=page]:font-semibold">
              {link.label}
            </a>
          ))}
        </nav>
      </DrawerContent>
    </Drawer>
  );
}

export function SiteHeader({ route, panelOpen, onTogglePanel }: { route: Route; panelOpen: boolean; onTogglePanel: () => void }) {
  const current = sectionOf(route);
  return (
    <header data-material="frosted-regular" className="sticky top-0 z-[var(--fenix-z-sticky)] flex h-14 items-center gap-1 rounded-none border-x-0 border-t-0 px-[var(--fenix-gutter)] shadow-none">
      <a href="#home" className="mr-4 whitespace-nowrap rounded-md text-body-lg font-bold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        Fenix UI
      </a>
      <nav aria-label="Site" className="hidden lg:flex">
        {links.map((link) => (
          <a key={link.label} href={link.href} aria-current={link.section === current ? "page" : undefined} className="flex h-9 items-center rounded-lg px-3 text-body-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:font-semibold aria-[current=page]:text-foreground">
            {link.label}
          </a>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-1">
        <SiteSearch />
        <a href={repository} className={buttonVariants({ variant: "ghost", className: "max-lg:hidden" })}>
          GitHub
        </a>
        <ModeToggle />
        <LookButton open={panelOpen} onToggle={onTogglePanel} />
        <MobileMenu current={current} />
      </div>
    </header>
  );
}
