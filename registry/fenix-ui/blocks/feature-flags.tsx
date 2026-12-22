"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Flag as FlagIcon, Plus, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { flags as demo, type Flag } from "@/registry/fenix-ui/blocks/saas-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { AlertDialog, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/registry/fenix-ui/ui/alert-dialog";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Slider } from "@/registry/fenix-ui/ui/slider";
import { Switch } from "@/registry/fenix-ui/ui/switch";
import { toast } from "@/registry/fenix-ui/ui/toast";

type Environment = keyof Flag["environments"];

const environments: ReadonlyArray<{ id: Environment; label: string }> = [
  { id: "development", label: "Development" },
  { id: "staging", label: "Staging" },
  { id: "production", label: "Production" },
];

function FeatureFlags({ flags: initial = demo, onCreate, className }: { flags?: ReadonlyArray<Flag>; onCreate?: () => void; className?: string }) {
  const [flags, setFlags] = useState<Array<Flag>>(() => initial.map((flag) => ({ ...flag, environments: { ...flag.environments } })));
  const [query, setQuery] = useState("");
  const [confirm, setConfirm] = useState<{ key: string; next: boolean } | null>(null);
  const visible = flags.filter((flag) => `${flag.name} ${flag.key}`.toLowerCase().includes(query.trim().toLowerCase()));
  const pending = flags.find((flag) => flag.key === confirm?.key);

  const update = (key: string, change: (flag: Flag) => Flag) => setFlags((current) => current.map((flag) => (flag.key === key ? { ...change(flag), updated: "just now" } : flag)));

  const toggle = (flag: Flag, environment: Environment, next: boolean) => {
    if (environment === "production") {
      setConfirm({ key: flag.key, next });
      return;
    }
    update(flag.key, (item) => ({ ...item, environments: { ...item.environments, [environment]: next } }));
  };

  const applyProduction = () => {
    if (!confirm || !pending) return;
    update(confirm.key, (item) => ({ ...item, environments: { ...item.environments, production: confirm.next }, rollout: confirm.next ? Math.max(item.rollout, 10) : 0 }));
    toast.success(`${pending.name} ${confirm.next ? "on" : "off"} in production`);
    setConfirm(null);
  };

  return (
    <section data-slot="feature-flags" aria-label="Feature flags" className={cn("flex flex-col gap-4 rounded-3xl border border-border bg-card p-5", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-body font-medium">Feature flags</h2>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search flags" aria-label="Search flags" className="h-9 w-48 rounded-lg border border-input bg-background pl-9 pr-3 text-body-sm pointer-coarse:text-body outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40" />
          </div>
          {onCreate && (
            <Button size="sm" onClick={onCreate}>
              <Plus />
              New
            </Button>
          )}
        </div>
      </div>
      <ul className="flex flex-col divide-y divide-border rounded-2xl border border-border">
        {visible.map((flag) => {
          const live = flag.environments.production;
          return (
            <li key={flag.key} className="flex flex-col gap-4 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="flex items-center gap-2 text-body-sm font-medium">
                    <FlagIcon className={cn("size-4", live ? "text-success-text" : "text-muted-foreground")} aria-hidden="true" />
                    {flag.name}
                  </span>
                  <span className="font-mono text-caption text-muted-foreground">{flag.key}</span>
                  <span className="text-footnote text-muted-foreground">{flag.description}</span>
                </div>
                <span className="text-caption text-muted-foreground">Updated {flag.updated}</span>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                {environments.map((environment) => (
                  <label key={environment.id} className={cn("flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-footnote", environment.id === "production" && flag.environments.production ? "border-fenix-green-6 bg-success-soft" : "border-border")}>
                    <span className="flex items-center gap-2">
                      <span className={cn("size-1.5 rounded-full", flag.environments[environment.id] ? "bg-fenix-green-9" : "bg-fenix-gray-7")} aria-hidden="true" />
                      {environment.label}
                    </span>
                    <Switch checked={flag.environments[environment.id]} onCheckedChange={(checked) => toggle(flag, environment.id, checked)} aria-label={`${flag.name} in ${environment.label}`} />
                  </label>
                ))}
              </div>
              <AnimatePresence initial={false}>
                {live && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={spring.smooth} className="overflow-hidden">
                    <div className="flex items-center gap-4">
                      <span className="w-28 shrink-0 text-footnote text-muted-foreground">Gradual rollout</span>
                      <Slider value={flag.rollout} min={0} max={100} step={5} onValueChange={(value) => update(flag.key, (item) => ({ ...item, rollout: Array.isArray(value) ? (value[0] ?? item.rollout) : value }))} aria-label={`Percentage of users for ${flag.name}`} />
                      <span className="w-12 text-right text-footnote font-medium tabular-nums">{flag.rollout}%</span>
                    </div>
                    <p className="mt-1 text-caption text-muted-foreground">{flag.rollout === 100 ? "On for all users." : `About ${Math.round(flag.rollout * 482).toLocaleString("en-US", { useGrouping: "always" })} of 48,200 users see this feature.`}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
        {visible.length === 0 && <li className="p-8 text-center text-body-sm text-muted-foreground">No flags found.</li>}
      </ul>
      <AlertDialog open={confirm !== null} onOpenChange={(open) => !open && setConfirm(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{confirm?.next ? "Turn on" : "Turn off"} in production?</AlertDialogTitle>
            <AlertDialogDescription>
              {confirm?.next ? `${pending?.name} will be visible to 10% of real users. You can raise the percentage later.` : `${pending?.name} will disappear right away for all real users.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
            <Button variant={confirm?.next ? "primary" : "destructive"} onClick={applyProduction}>
              {confirm?.next ? "Turn on" : "Turn off"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}

export { FeatureFlags };
