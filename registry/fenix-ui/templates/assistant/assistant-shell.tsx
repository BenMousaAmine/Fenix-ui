"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { AudioLines, Bot, Gauge, ImageIcon, MessageSquare, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Toaster } from "@/registry/fenix-ui/ui/toast";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/fenix-ui/ui/tooltip";
import { TemplateBase, TemplateLink, useTemplatePath } from "@/registry/fenix-ui/templates/template-link";

const nav: ReadonlyArray<{ label: string; href: string; icon: LucideIcon }> = [
  { label: "Chat", href: "/", icon: MessageSquare },
  { label: "Images", href: "/images", icon: ImageIcon },
  { label: "Agents", href: "/agents", icon: Bot },
  { label: "Voice", href: "/voice", icon: AudioLines },
  { label: "Usage and models", href: "/usage", icon: Gauge },
];

function Frame({ children }: { children: ReactNode }) {
  const path = useTemplatePath();
  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <aside className="sticky top-0 hidden h-dvh w-16 shrink-0 flex-col items-center gap-2 border-r border-border bg-muted/30 py-3 md:flex">
        <TemplateLink href="/" aria-label="Nova, home" className="mb-3 flex size-10 items-center justify-center rounded-2xl bg-linear-to-br from-fenix-blue-9 to-[oklch(0.6_0.2_300)] text-white">
          <Sparkles className="size-5" aria-hidden="true" />
        </TemplateLink>
        <nav aria-label="Sections" className="flex flex-col gap-1">
          {nav.map((item) => (
            <Tooltip key={item.href}>
              <TooltipTrigger
                render={<TemplateLink href={item.href} />}
                aria-label={item.label}
                aria-current={item.href === path ? "page" : undefined}
                className="flex size-10 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-foreground"
              >
                <item.icon className="size-5" aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent side="right">{item.label}</TooltipContent>
            </Tooltip>
          ))}
        </nav>
        <span aria-hidden="true" className="mt-auto flex size-9 items-center justify-center rounded-full bg-fenix-blue-3 text-caption font-semibold text-fenix-blue-11">
          EC
        </span>
      </aside>
      <main id="content" className="min-w-0 flex-1 pb-[calc(4rem+max(0.5rem,env(safe-area-inset-bottom)))] md:pb-0">
        {children}
      </main>
      <nav aria-label="Sections" data-material="frosted-thick" className="fixed inset-x-0 bottom-0 z-[var(--fenix-z-sticky)] grid grid-cols-5 rounded-none border-x-0 border-b-0 px-1 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 shadow-none md:hidden">
        {nav.map((item) => {
          const active = item.href === path;
          return (
            <TemplateLink key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={cn("flex flex-col items-center gap-0.5 py-1 text-[11px] font-medium", active ? "text-primary" : "text-muted-foreground")}>
              <span className={cn("flex h-7 w-12 items-center justify-center rounded-full transition-colors", active && "bg-fenix-blue-3")}>
                <item.icon className="size-5" aria-hidden="true" />
              </span>
              {item.label.split(" ")[0]}
            </TemplateLink>
          );
        })}
      </nav>
    </div>
  );
}

function AssistantShell({ base, children }: { base: string; children: ReactNode }) {
  return (
    <TemplateBase base={base}>
      <Frame>{children}</Frame>
      <Toaster position="top-center" />
    </TemplateBase>
  );
}

export { AssistantShell };
