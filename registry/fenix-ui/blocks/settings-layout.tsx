"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";

type SettingsSection = { id: string; label: string; icon: LucideIcon };

type SettingsLayoutProps = {
  title?: string;
  description?: string;
  sections: ReadonlyArray<SettingsSection>;
  value: string;
  onValueChange: (value: string) => void;
  children: ReactNode;
  className?: string;
};

function SettingsLayout({ title = "Settings", description = "Manage your account and workspace.", sections, value, onValueChange, children, className }: SettingsLayoutProps) {
  return (
    <div data-slot="settings-layout" className={cn("flex flex-col", className)}>
      <div className="border-b border-border px-4 py-6 md:px-6">
        <h1 className="text-title-lg">{title}</h1>
        <p className="text-body-sm text-muted-foreground">{description}</p>
      </div>
      <div className="grid gap-6 p-4 md:p-6 lg:grid-cols-[13rem_1fr] lg:gap-10">
        <nav aria-label="Settings sections" className="-mx-4 flex gap-1 overflow-x-auto px-4 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:px-0">
          {sections.map((section) => {
            const active = section.id === value;
            return (
              <button
                key={section.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => onValueChange(section.id)}
                className={cn(
                  "relative flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-left text-body-sm outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
                  active ? "font-medium text-foreground" : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                )}
              >
                {active && <motion.span layoutId="settings-nav-active" transition={spring.snappy} className="absolute inset-0 rounded-lg bg-accent" />}
                <section.icon className="relative size-4" aria-hidden="true" />
                <span className="relative">{section.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="min-w-0 max-w-3xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={value} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={spring.snappy}>
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

type SettingsSaveBarProps = {
  dirty: boolean;
  saving?: boolean;
  onReset: () => void;
  onSave: () => void;
  message?: string;
};

function SettingsSaveBar({ dirty, saving = false, onReset, onSave, message = "You have unsaved changes" }: SettingsSaveBarProps) {
  return (
    <AnimatePresence>
      {dirty && (
        <motion.div
          role="region"
          aria-label="Unsaved changes"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.98 }}
          transition={spring.sheet}
          data-material="frosted-thick"
          className="sticky bottom-[max(1rem,env(safe-area-inset-bottom))] z-10 mt-6 flex items-center justify-between gap-3 rounded-2xl p-2 pl-4 shadow-lg"
        >
          <span className="text-body-sm font-medium">{message}</span>
          <span className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={onReset} disabled={saving}>
              Cancel
            </Button>
            <Button size="sm" onClick={onSave} loading={saving}>
              Save
            </Button>
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SettingsSection({ title, description, children, className }: { title: string; description?: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn("flex flex-col gap-4 border-b border-border py-8 first:pt-0 last:border-b-0", className)}>
      <div className="flex flex-col gap-1">
        <h2 className="text-title-sm">{title}</h2>
        {description && <p className="text-body-sm text-muted-foreground">{description}</p>}
      </div>
      {children}
    </section>
  );
}

export { SettingsLayout, SettingsSaveBar, SettingsSection };
export type { SettingsSection as SettingsSectionItem };
