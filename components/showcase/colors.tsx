"use client";

import { Bell, Check, CreditCard, Search } from "lucide-react";
import { LookControls } from "@/components/showcase/look/look-controls";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Progress } from "@/registry/fenix-ui/ui/progress";
import { Switch } from "@/registry/fenix-ui/ui/switch";

const steps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

const scales = [
  { name: "blue", label: "Primary", note: "fenix-blue · follows the color picked in the theme" },
  { name: "gray", label: "Grays", note: "fenix-gray · follows the grays picked in the theme" },
  { name: "green", label: "Green", note: "fenix-green · success" },
  { name: "amber", label: "Amber", note: "fenix-amber · warning" },
  { name: "red", label: "Red", note: "fenix-red · error" },
  { name: "purple", label: "Purple", note: "fenix-purple" },
  { name: "indigo", label: "Indigo", note: "fenix-indigo" },
  { name: "pink", label: "Pink", note: "fenix-pink" },
  { name: "orange", label: "Orange", note: "fenix-orange" },
  { name: "lime", label: "Lime", note: "fenix-lime" },
  { name: "teal", label: "Teal", note: "fenix-teal" },
  { name: "cyan", label: "Cyan", note: "fenix-cyan" },
  { name: "sand", label: "Sand", note: "fenix-sand · warm gray" },
  { name: "stone", label: "Stone", note: "fenix-stone · neutral gray" },
] as const;

const usage = [
  { steps: "1–2", text: "Page and card backgrounds" },
  { steps: "3–5", text: "Subtle backgrounds, hover and selection" },
  { steps: "6–8", text: "Borders, separators and focus" },
  { steps: "9–10", text: "Solid color: buttons, badges, indicators" },
  { steps: "11–12", text: "Colored text and high-contrast text" },
];

const semantic = [
  { bg: "background", fg: "foreground" },
  { bg: "card", fg: "card-foreground" },
  { bg: "primary", fg: "primary-foreground" },
  { bg: "secondary", fg: "secondary-foreground" },
  { bg: "muted", fg: "muted-foreground" },
  { bg: "accent", fg: "accent-foreground" },
  { bg: "destructive", fg: "destructive-foreground" },
  { bg: "success", fg: "success-foreground" },
  { bg: "warning", fg: "warning-foreground" },
  { bg: "info", fg: "info-foreground" },
] as const;

const statuses = [
  { soft: "success-soft", text: "success-text", label: "Payment succeeded" },
  { soft: "warning-soft", text: "warning-text", label: "In review" },
  { soft: "danger-soft", text: "danger-text", label: "Card declined" },
  { soft: "info-soft", text: "info-text", label: "New version" },
] as const;

const charts = [1, 2, 3, 4, 5] as const;

export function Preview() {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-border bg-background p-5" aria-label="Theme preview">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-caption text-muted-foreground">Preview</p>
          <p className="text-title-sm">Your system</p>
        </div>
        <div className="relative w-full max-w-56">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input placeholder="Search" aria-label="Search the preview" className="pl-9" />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-body-sm font-medium">
              <CreditCard className="size-4 text-primary" aria-hidden="true" />
              Pro plan
            </span>
            <Badge variant="soft">Active</Badge>
          </div>
          <p className="text-display-sm tabular-nums tracking-tight">$24</p>
          <Progress value={68} aria-label="Plan usage" />
          <div className="flex gap-2">
            <Button size="sm">Switch to yearly</Button>
            <Button size="sm" variant="outline">
              Details
            </Button>
          </div>
        </div>
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
          <span className="flex items-center gap-2 text-body-sm font-medium">
            <Bell className="size-4 text-primary" aria-hidden="true" />
            Notifications
          </span>
          {["New orders", "Team messages", "Weekly report"].map((label, index) => (
            <label key={label} className="flex items-center justify-between gap-3 text-body-sm">
              {label}
              <Switch defaultChecked={index !== 2} />
            </label>
          ))}
          <label className="flex items-center gap-2 text-footnote text-muted-foreground">
            <Checkbox defaultChecked />
            Also notify me by email
          </label>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {statuses.map((status) => (
          <span key={status.soft} className="rounded-full px-3 py-1 text-footnote font-medium" style={{ background: `var(--${status.soft})`, color: `var(--${status.text})` }}>
            {status.label}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3 rounded-2xl bg-info-soft p-3 text-body-sm text-info-text">
        <Check className="size-4 shrink-0" aria-hidden="true" />
        The theme applies to components, blocks, screens and templates.
      </div>
    </div>
  );
}

export function Colors() {
  return (
    <div className="flex flex-col gap-12">
      <div className="grid items-start gap-6 lg:grid-cols-[22rem_1fr]">
        <div className="rounded-3xl border border-border bg-card p-5 lg:sticky lg:top-[calc(5rem+env(safe-area-inset-top))]">
          <LookControls />
        </div>
        <Preview />
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h3 className="text-title-sm">12-step scales</h3>
          <ul className="grid gap-2 text-footnote sm:grid-cols-5">
            {usage.map((item) => (
              <li key={item.steps} className="rounded-xl bg-muted/60 p-3">
                <span className="font-mono font-medium">{item.steps}</span>
                <span className="block text-muted-foreground">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
        {scales.map((scale) => (
          <div key={scale.name}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-body font-medium">{scale.label}</h4>
              <span className="font-mono text-caption text-muted-foreground">{scale.note}</span>
            </div>
            <div className="mt-2 grid grid-cols-6 gap-1.5 sm:grid-cols-12">
              {steps.map((step) => (
                <div key={step} className="flex flex-col gap-1">
                  <div className="aspect-[4/3] rounded-md border border-border/60" style={{ background: `var(--fenix-${scale.name}-${step})` }} title={`fenix-${scale.name}-${step}`} />
                  <span className="font-mono text-caption text-muted-foreground tabular-nums">{step}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-title-sm">Semantic roles</h3>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {semantic.map((role) => (
            <div key={role.bg} className="flex h-24 flex-col justify-between rounded-lg border border-border p-3" style={{ background: `var(--${role.bg})`, color: `var(--${role.fg})` }}>
              <span className="text-title-sm">Aa</span>
              <span className="font-mono text-caption">{role.bg}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-title-sm">Charts</h3>
        <div className="mt-4 flex items-end gap-2">
          {charts.map((chart, index) => (
            <div key={chart} className="flex flex-col items-center gap-1.5">
              <div className="w-10 rounded-t-md" style={{ background: `var(--chart-${chart})`, height: `${40 + index * 14}px` }} />
              <span className="font-mono text-caption text-muted-foreground">{chart}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
