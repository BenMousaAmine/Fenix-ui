"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { SectionNav } from "@/components/showcase/section-nav";
import { SiteSearch } from "@/components/showcase/site-search";
import { LiquidGlassCustomizer } from "@/registry/fenix-ui/components/liquid-glass-panel";
import { ThemeCustomizer } from "@/registry/fenix-ui/components/theme-customizer";
import { ThemeToggle, TransparencyToggle } from "@/registry/fenix-ui/components/theme-toggle";
import { Drawer, DrawerClose, DrawerContent, DrawerTitle, DrawerTrigger } from "@/registry/fenix-ui/ui/drawer";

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

function MobileMenu({ current }: { current: SitePage | "home" }) {
  const [open, setOpen] = useState(false);
  return (
    <Drawer open={open} onOpenChange={setOpen} swipeDirection="right" showSwipeHandle={false}>
      <DrawerTrigger aria-label="Open menu" className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-card shadow-xs outline-none transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 lg:hidden">
        <Menu className="size-4" aria-hidden="true" />
      </DrawerTrigger>
      <DrawerContent className="data-[swipe-axis=x]:[--drawer-content-width:min(20rem,85vw)]">
        <div className="flex items-center justify-between px-5 pb-2 pt-5">
          <DrawerTitle className="text-body font-semibold">
            Fenix <span className="text-primary">UI</span>
          </DrawerTitle>
          <DrawerClose aria-label="Close menu" className="inline-flex size-8 items-center justify-center rounded-full outline-none transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50">
            <X className="size-4" aria-hidden="true" />
          </DrawerClose>
        </div>
        <nav aria-label="Pages" className="flex flex-col gap-0.5 overflow-y-auto px-3 py-2">
          {sitePages.map((page) => (
            <Link
              key={page.key}
              href={page.href}
              onClick={() => setOpen(false)}
              aria-current={current === page.key ? "page" : undefined}
              className="rounded-xl px-3 py-2.5 text-body text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-foreground"
            >
              {page.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-3 border-t border-border px-5 py-4">
          <span className="text-caption font-medium text-muted-foreground">Appearance</span>
          <ThemeToggle className="self-start" />
          <TransparencyToggle className="self-start" />
        </div>
      </DrawerContent>
    </Drawer>
  );
}

export function SiteHeader({ current, sections }: SiteHeaderProps) {
  const label = sitePages.find((page) => page.key === current)?.label;
  return (
    <header
      data-slot="site-header"
      data-material="frosted-regular"
      className="sticky top-0 z-[var(--fenix-z-sticky)] rounded-none border-x-0 border-t-0 shadow-none [:root[data-glass-floating]_&]:top-3 [:root[data-glass-floating]_&]:mx-3 [:root[data-glass-floating]_&]:mt-3 [:root[data-glass-floating]_&]:rounded-[1.5rem] [:root[data-glass-floating]_&]:border [:root[data-glass-floating]_&]:shadow-[var(--m-shadow)]"
    >
      <div className="mx-auto flex max-w-content items-center gap-4 px-[var(--fenix-gutter)] py-3">
        <Link href="/" className="whitespace-nowrap rounded-md font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          Fenix <span className="text-primary">UI</span>
        </Link>
        <nav aria-label="Pages" className="hidden gap-1 lg:flex">
          {sitePages.map((page) => (
            <Link
              key={page.key}
              href={page.href}
              aria-current={current === page.key ? "page" : undefined}
              className="whitespace-nowrap rounded-full px-2.5 py-1 text-footnote text-muted-foreground transition-colors duration-150 hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-foreground"
            >
              {page.label}
            </Link>
          ))}
        </nav>
        {label && <span className="min-w-0 truncate text-footnote text-muted-foreground lg:hidden">{label}</span>}
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <SiteSearch />
          <LiquidGlassCustomizer className="[&>span]:hidden" />
          <ThemeCustomizer />
          <TransparencyToggle className="hidden 2xl:inline-flex" />
          <ThemeToggle className="hidden lg:inline-flex" />
          <MobileMenu current={current} />
        </div>
      </div>
      {sections.length > 0 && <SectionNav sections={sections} />}
    </header>
  );
}
