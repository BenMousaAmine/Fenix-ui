"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";

export type GlassSidebarItem = {
  id: string;
  label: string;
  icon: ReactNode;
  count?: number;
};

export type GlassSidebarSection = {
  title?: string;
  items: ReadonlyArray<GlassSidebarItem>;
};

type GlassSidebarProps = {
  sections: ReadonlyArray<GlassSidebarSection>;
  value: string;
  onValueChange: (value: string) => void;
  footer?: ReactNode;
  label?: string;
  className?: string;
};

function GlassSidebar({ sections, value, onValueChange, footer, label = "Sidebar", className }: GlassSidebarProps) {
  return (
    <GlassSurface radius={24} optics={{ thickness: 24, bevel: 20, frost: 4, tint: 0.22 }} className={cn("flex w-full max-w-64 flex-col gap-4 p-3", className)}>
      <div className="flex items-center gap-2 px-1.5 pt-1" aria-hidden="true">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
      </div>
      <nav aria-label={label} className="flex flex-col gap-4">
        {sections.map((section, sectionIndex) => (
          <div key={section.title ?? sectionIndex} className="flex flex-col gap-0.5">
            {section.title && <p className="px-2.5 pb-1 text-caption text-foreground">{section.title}</p>}
            {section.items.map((item) => {
              const active = item.id === value;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => onValueChange(item.id)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left text-body-sm font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-4.5 [&_svg]:shrink-0",
                    active
                      ? "bg-white/45 font-semibold shadow-[inset_0_1px_0_rgb(255_255_255/0.7),0_4px_10px_-6px_rgb(0_0_0/0.25)] dark:bg-white/12 dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.15)] [&_svg]:text-primary"
                      : "text-foreground hover:bg-white/20 dark:hover:bg-white/6 [&_svg]:text-foreground/60",
                  )}
                >
                  {item.icon}
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  {item.count !== undefined && <span className="text-caption font-normal tabular-nums text-foreground">{item.count}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </nav>
      {footer && <div className="mt-auto border-t border-white/25 px-1 pt-3 dark:border-white/10">{footer}</div>}
    </GlassSurface>
  );
}

export { GlassSidebar };
