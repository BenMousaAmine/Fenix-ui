"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { LookButton, LookPanel, useLookPanel } from "@/components/showcase/look/look-panel";
import { useLook } from "@/components/showcase/look/look-provider";
import { SectionNav } from "@/components/showcase/section-nav";
import { repository } from "@/components/showcase/site-links";
import { SiteSearch } from "@/components/showcase/site-search";
import { Button, buttonVariants } from "@/registry/fenix-ui/ui/button";
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from "@/registry/fenix-ui/ui/drawer";

export const sitePages = [
  { key: "docs", href: "/docs", label: "Docs" },
  { key: "components", href: "/components", label: "Components" },
  { key: "blocks", href: "/blocks", label: "Blocks" },
  { key: "templates", href: "/templates", label: "Templates" },
  { key: "effects", href: "/effects", label: "Effects" },
  { key: "liquid-glass", href: "/liquid-glass", label: "Liquid Glass" },
] as const;

export type SitePage = (typeof sitePages)[number]["key"];

type SiteHeaderProps = {
  current: SitePage | "home";
  sections: ReadonlyArray<{ id: string; label: string }>;
};

function ModeToggle() {
  const { dark, setMode } = useLook();
  return (
    <Button variant="ghost" size="icon" data-mode-toggle aria-label={dark ? "Switch to light" : "Switch to dark"} onClick={() => setMode(dark ? "light" : "dark")} className="max-sm:hidden">
      {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </Button>
  );
}

function MobileMenu({ current }: { current: SitePage | "home" }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const linkClass = "flex min-h-11 items-center rounded-lg px-3 text-body outline-none focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:bg-accent aria-[current=page]:font-semibold";
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger aria-label="Open the menu" className={buttonVariants({ variant: "ghost", size: "icon", className: "lg:hidden" })}>
        <Menu aria-hidden="true" />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerTitle className="pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-2">Fenix UI</DrawerTitle>
        <nav aria-label="Pages" className="flex flex-col pb-[max(1.5rem,env(safe-area-inset-bottom))] pl-[max(0.5rem,env(safe-area-inset-left))] pr-[max(0.5rem,env(safe-area-inset-right))] pt-2">
          {sitePages.map((page) => (
            <Link key={page.key} href={page.href} onClick={close} aria-current={current === page.key ? "page" : undefined} className={linkClass}>
              {page.label}
            </Link>
          ))}
          <a href={repository} onClick={close} className={linkClass}>
            GitHub
          </a>
        </nav>
      </DrawerContent>
    </Drawer>
  );
}

export function SiteHeader({ current, sections }: SiteHeaderProps) {
  const panel = useLookPanel(current === "home");
  return (
    <>
      <header
        data-slot="site-header"
        data-material="frosted-regular"
        className={cn(
          "sticky top-0 z-[var(--fenix-z-sticky)] rounded-none border-x-0 border-t-0 pt-[env(safe-area-inset-top)] shadow-none [:root[data-glass-floating]_&]:top-[calc(0.75rem+env(safe-area-inset-top))] [:root[data-glass-floating]_&]:mx-3 [:root[data-glass-floating]_&]:mt-[calc(0.75rem+env(safe-area-inset-top))] [:root[data-glass-floating]_&]:pt-0 [:root[data-glass-floating]_&]:rounded-[1.5rem] [:root[data-glass-floating]_&]:border [:root[data-glass-floating]_&]:shadow-[var(--m-shadow)]",
          panel.open && "xl:-mr-72",
        )}
      >
        <div className="flex h-14 items-center gap-1 px-[var(--fenix-gutter)]">
          <Link href="/" className="mr-4 whitespace-nowrap rounded-md text-body-lg font-bold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
            Fenix UI
          </Link>
          <nav aria-label="Pages" className="hidden lg:flex">
            {sitePages.map((page) => (
              <Link
                key={page.key}
                href={page.href}
                aria-current={current === page.key ? "page" : undefined}
                className="flex h-9 items-center whitespace-nowrap rounded-lg px-3 text-body-sm text-muted-foreground outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:font-semibold aria-[current=page]:text-foreground"
              >
                {page.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <SiteSearch />
            <a href={repository} className={buttonVariants({ variant: "ghost", className: "max-lg:hidden" })}>
              GitHub
            </a>
            <ModeToggle />
            <LookButton open={panel.open} onToggle={() => panel.setOpen(!panel.open)} />
            <MobileMenu current={current} />
          </div>
        </div>
        {sections.length > 0 && <SectionNav sections={sections} />}
      </header>
      {panel.open && <LookPanel className={sections.length > 0 ? "top-[calc(6rem+env(safe-area-inset-top))]" : undefined} onClose={() => panel.setOpen(false)} />}
    </>
  );
}
