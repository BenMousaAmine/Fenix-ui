"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { models } from "@/registry/fenix-ui/blocks/ai-demo-data";
import { SettingsApiKeys } from "@/registry/fenix-ui/blocks/settings-api-keys";
import { UpgradeDialog } from "@/registry/fenix-ui/blocks/upgrade-dialog";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";

const usage: Record<string, { messages: number; tokens: number }> = {
  pro: { messages: 412, tokens: 1_840_000 },
  fast: { messages: 1_286, tokens: 960_000 },
  mini: { messages: 2_045, tokens: 310_000 },
};

const limit = 4_000_000;

function format(value: number): string {
  return value.toLocaleString("en-US", { useGrouping: "always" });
}

export default function AssistantUsage() {
  const [open, setOpen] = useState(false);
  const total = Object.values(usage).reduce((sum, item) => sum + item.tokens, 0);
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-6 md:px-8 md:py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-title-lg">Usage and models</h1>
          <p className="text-body text-muted-foreground">November usage. Resets on December 1.</p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Sparkles />
          Increase limits
        </Button>
      </div>
      <section aria-label="Total usage" className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-body-sm font-medium">Tokens used</span>
          <span className="text-footnote tabular-nums text-muted-foreground">
            <span className="text-foreground">{format(total)}</span> of {format(limit)}
          </span>
        </div>
        <div className="flex h-3 gap-0.5 overflow-hidden rounded-full bg-fenix-gray-4" role="img" aria-label={`${Math.round((total / limit) * 100)}% of the monthly limit`}>
          {models.map((model, index) => (
            <motion.span key={model.id} className="h-full first:rounded-l-full" style={{ background: `var(--chart-${index + 1})` }} initial={{ width: 0 }} animate={{ width: `${((usage[model.id]?.tokens ?? 0) / limit) * 100}%` }} transition={{ ...spring.smooth, delay: index * 0.06 }} />
          ))}
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-footnote">
          {models.map((model, index) => (
            <li key={model.id} className="flex items-center gap-1.5">
              <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: `var(--chart-${index + 1})` }} />
              {model.name}
            </li>
          ))}
        </ul>
      </section>
      <ul className="grid gap-3 md:grid-cols-3">
        {models.map((model, index) => (
          <li key={model.id} className="flex flex-col gap-2 rounded-3xl border border-border bg-card p-4">
            <span className="flex items-center gap-2 text-body-sm font-medium">
              <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: `var(--chart-${index + 1})` }} />
              {model.name}
              {model.badge && <span className="rounded-full bg-fenix-blue-3 px-1.5 text-[10px] font-semibold text-fenix-blue-11">{model.badge}</span>}
            </span>
            <span className="text-caption text-muted-foreground">{model.description}</span>
            <dl className="mt-auto grid grid-cols-2 gap-2 pt-2 text-footnote">
              <div>
                <dt className="text-caption text-muted-foreground">Messages</dt>
                <dd className="font-semibold tabular-nums">{format(usage[model.id]?.messages ?? 0)}</dd>
              </div>
              <div>
                <dt className="text-caption text-muted-foreground">Tokens</dt>
                <dd className="font-semibold tabular-nums">{format(usage[model.id]?.tokens ?? 0)}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <SettingsApiKeys />
      <UpgradeDialog open={open} onOpenChange={setOpen} current="pro" reason="Business gives you 10x higher limits and priority access to the most capable models." />
    </div>
  );
}
