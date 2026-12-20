"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { AlertTriangle, CreditCard, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { plans, usage as demoUsage, usageLabels, type Plan, type UsageKey } from "@/registry/fenix-ui/blocks/saas-demo-data";
import { UpgradeDialog } from "@/registry/fenix-ui/blocks/upgrade-dialog";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";

type PlanUsageProps = {
  plan?: Plan["id"];
  usage?: Record<UsageKey, number>;
  renewal?: string;
  onManage?: () => void;
  className?: string;
};

function format(key: UsageKey, value: number): string {
  const unit = usageLabels[key].unit;
  const number = value.toLocaleString("en-US", { maximumFractionDigits: 1, useGrouping: "always" });
  return unit ? `${number} ${unit}` : number;
}

function PlanUsage({ plan: planId = "pro", usage = demoUsage, renewal = "December 12, 2026", onManage, className }: PlanUsageProps) {
  const [open, setOpen] = useState(false);
  const plan = plans.find((item) => item.id === planId) ?? (plans[1] as Plan);
  const rows = (Object.keys(usageLabels) as Array<UsageKey>).map((key) => ({ key, used: usage[key], limit: plan.limits[key], ratio: usage[key] / plan.limits[key] }));
  const critical = rows.filter((row) => row.ratio >= 0.9);

  return (
    <section data-slot="plan-usage" aria-label="Plan and usage" className={cn("flex flex-col gap-5 rounded-3xl border border-border bg-card p-5", className)}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-footnote text-muted-foreground">Current plan</p>
          <p className="flex items-baseline gap-2">
            <span className="text-title">{plan.name}</span>
            <span className="text-body-sm text-muted-foreground">${plan.yearly}/seat per month, billed yearly</span>
          </p>
          <p className="flex items-center gap-1.5 text-footnote text-muted-foreground">
            <CreditCard className="size-3.5" aria-hidden="true" />
            Renews on {renewal}
          </p>
        </div>
        <div className="flex gap-2">
          {onManage && (
            <Button variant="outline" onClick={onManage}>
              Manage
            </Button>
          )}
          <Button onClick={() => setOpen(true)}>
            <Sparkles />
            Upgrade to Business
          </Button>
        </div>
      </div>
      {critical.length > 0 && (
        <div role="alert" className="flex items-start gap-3 rounded-2xl bg-warning-soft p-3 text-body-sm text-warning-text">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>
            You&apos;re about to reach your <strong className="font-semibold">{critical.map((row) => usageLabels[row.key].label.toLowerCase()).join(" and ")}</strong> limit. Past the limit, new requests will be rejected.
          </p>
        </div>
      )}
      <ul className="grid gap-4 sm:grid-cols-2">
        {rows.map((row, index) => {
          const tone = row.ratio >= 0.9 ? "bg-fenix-red-9" : row.ratio >= 0.75 ? "bg-fenix-amber-9" : "bg-primary";
          return (
            <li key={row.key} className="flex flex-col gap-2 rounded-2xl border border-border p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-body-sm font-medium">{usageLabels[row.key].label}</span>
                <span className="text-footnote tabular-nums text-muted-foreground">
                  <span className="text-foreground">{format(row.key, row.used)}</span> of {format(row.key, row.limit)}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-fenix-gray-4" role="meter" aria-label={usageLabels[row.key].label} aria-valuemin={0} aria-valuemax={row.limit} aria-valuenow={row.used} aria-valuetext={`${Math.round(row.ratio * 100)}%`}>
                <motion.span className={cn("block h-full rounded-full", tone)} initial={{ width: 0 }} whileInView={{ width: `${Math.min(1, row.ratio) * 100}%` }} viewport={{ once: true }} transition={{ ...spring.smooth, delay: index * 0.06 }} />
              </div>
              <span className={cn("text-caption", row.ratio >= 0.9 ? "text-danger-text" : row.ratio >= 0.75 ? "text-warning-text" : "text-muted-foreground")}>{Math.round(row.ratio * 100)}% used{row.key === "api" ? " this month, resets on December 1" : ""}</span>
            </li>
          );
        })}
      </ul>
      <UpgradeDialog open={open} onOpenChange={setOpen} current={plan.id} reason={critical.length ? "Business gives you 20 times the API calls and 2 TB of storage." : undefined} />
    </section>
  );
}

export { PlanUsage };
