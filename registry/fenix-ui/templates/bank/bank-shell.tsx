"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowLeftRight, CreditCard, FileText, Home, LineChart, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { Toaster } from "@/registry/fenix-ui/ui/toast";
import { TemplateBase, TemplateLink, useTemplatePath } from "@/registry/fenix-ui/templates/template-link";

const nav: ReadonlyArray<{ label: string; short: string; href: string; icon: LucideIcon }> = [
  { label: "Account", short: "Account", href: "/", icon: Home },
  { label: "Cards", short: "Cards", href: "/cards", icon: CreditCard },
  { label: "Payments and exchange", short: "Pay", href: "/payments", icon: ArrowLeftRight },
  { label: "Investments", short: "Invest", href: "/investments", icon: LineChart },
  { label: "Invoices", short: "Invoices", href: "/invoices", icon: FileText },
];

function Frame({ children }: { children: ReactNode }) {
  const path = useTemplatePath();
  const current = nav.find((item) => item.href === path) ?? nav[0];
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[15rem_1fr]">
      <aside className="sticky top-0 hidden h-dvh flex-col gap-6 border-r border-border bg-muted/30 p-4 md:flex">
        <TemplateLink href="/" className="flex items-center gap-2 px-2 pt-1">
          <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-xl bg-linear-to-br from-[oklch(0.65_0.17_150)] to-[oklch(0.5_0.15_190)] text-body-sm font-bold text-white">
            F
          </span>
          <span className="text-body font-semibold">Fenix Bank</span>
        </TemplateLink>
        <nav aria-label="Sections" className="flex flex-col gap-1">
          {nav.map((item) => (
            <TemplateLink key={item.href} href={item.href} aria-current={item.href === path ? "page" : undefined} className="flex items-center gap-3 rounded-xl px-3 py-2 text-body-sm text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-foreground">
              <item.icon className="size-4" aria-hidden="true" />
              {item.label}
            </TemplateLink>
          ))}
        </nav>
        <div className="mt-auto flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
          <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-fenix-blue-3 text-footnote font-semibold text-fenix-blue-11">
            EC
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-body-sm font-medium">Emma Carter</span>
            <span className="truncate text-caption text-muted-foreground">Personal account</span>
          </span>
          <button type="button" aria-label="Sign out" className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground">
            <LogOut className="size-4" />
          </button>
        </div>
      </aside>
      <div className="flex min-w-0 flex-col pb-20 md:pb-0">
        <header data-material="frosted-regular" className="sticky top-0 z-[var(--fenix-z-sticky)] flex h-14 items-center gap-3 rounded-none border-x-0 border-t-0 px-4 shadow-none md:px-8">
          <h1 className="text-body font-semibold">{current?.label}</h1>
          <span aria-hidden="true" className="ml-auto flex size-8 items-center justify-center rounded-full bg-fenix-blue-3 text-caption font-semibold text-fenix-blue-11 md:hidden">
            EC
          </span>
        </header>
        <main id="content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-8 md:py-8">
          {children}
        </main>
      </div>
      <nav aria-label="Sections" data-material="frosted-thick" className="fixed inset-x-0 bottom-0 z-[var(--fenix-z-sticky)] grid grid-cols-5 rounded-none border-x-0 border-b-0 px-1 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 shadow-none md:hidden">
        {nav.map((item) => {
          const active = item.href === path;
          return (
            <TemplateLink key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={cn("flex flex-col items-center gap-0.5 rounded-xl py-1 text-[11px] font-medium transition-colors", active ? "text-primary" : "text-muted-foreground")}>
              <span className={cn("flex h-7 w-12 items-center justify-center rounded-full transition-colors", active && "bg-fenix-blue-3")}>
                <item.icon className="size-5" aria-hidden="true" />
              </span>
              {item.short}
            </TemplateLink>
          );
        })}
      </nav>
    </div>
  );
}

function BankShell({ base, children }: { base: string; children: ReactNode }) {
  return (
    <TemplateBase base={base}>
      <Frame>{children}</Frame>
      <Toaster position="top-center" />
    </TemplateBase>
  );
}

export { BankShell };
