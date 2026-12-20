"use client";

import { useState } from "react";
import { Check, CreditCard, Download, Plus, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { money, shortDate } from "@/registry/fenix-ui/blocks/app-demo-data";
import { ActionPanel } from "@/registry/fenix-ui/blocks/action-panel";
import { SettingsSection } from "@/registry/fenix-ui/blocks/settings-layout";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/registry/fenix-ui/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/registry/fenix-ui/ui/dropdown-menu";
import { Meter } from "@/registry/fenix-ui/ui/meter";
import { RadioGroup, RadioGroupItem } from "@/registry/fenix-ui/ui/radio-group";
import { toast } from "@/registry/fenix-ui/ui/toast";

type Plan = { id: string; name: string; price: number; features: string };

type PaymentMethod = { id: string; brand: string; last4: string; expiry: string };

const plans: ReadonlyArray<Plan> = [
  { id: "starter", name: "Starter", price: 0, features: "3 seats, basic reports" },
  { id: "pro", name: "Pro", price: 19, features: "Unlimited seats, automations" },
  { id: "business", name: "Business", price: 39, features: "SSO, advanced roles, dedicated support" },
];

const invoices = [
  { id: "INV-2026-118", date: "2026-11-01", amount: 936 },
  { id: "INV-2026-097", date: "2026-10-01", amount: 936 },
  { id: "INV-2026-081", date: "2026-09-01", amount: 858 },
  { id: "INV-2026-063", date: "2026-08-01", amount: 858 },
];

type SettingsBillingProps = {
  seats?: number;
  renewal?: string;
  onAddMethod?: () => void;
  onEditDetails?: () => void;
  onDownloadInvoice?: (invoiceId: string) => void;
  className?: string;
};

function SettingsBilling({ seats = 24, renewal = "2026-12-01", onAddMethod, onEditDetails, onDownloadInvoice, className }: SettingsBillingProps) {
  const [current, setCurrent] = useState("business");
  const [choice, setChoice] = useState("business");
  const [methods, setMethods] = useState<Array<PaymentMethod>>([
    { id: "m1", brand: "Visa", last4: "4242", expiry: "08/28" },
    { id: "m2", brand: "Mastercard", last4: "5454", expiry: "02/27" },
  ]);
  const [defaultMethod, setDefaultMethod] = useState("m1");

  const removeMethod = (target: PaymentMethod) => {
    const position = methods.findIndex((item) => item.id === target.id);
    setMethods((list) => list.filter((item) => item.id !== target.id));
    toast(`${target.brand} ending in ${target.last4} removed`, { action: { label: "Undo", onClick: () => setMethods((list) => list.toSpliced(position, 0, target)) } });
  };

  const plan = plans.find((item) => item.id === current) ?? plans[2];

  return (
    <div data-slot="settings-billing" className={cn("flex flex-col", className)}>
      <SettingsSection title="Plan">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-5">
          <div aria-hidden="true" className="absolute -right-16 -top-16 size-48 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--fenix-blue-9)_25%,transparent),transparent)]" />
          <div className="relative flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="flex items-center gap-2 text-title-sm">
                <Sparkles className="size-4 text-primary" aria-hidden="true" />
                {plan?.name} plan
              </span>
              <span className="text-body-sm text-muted-foreground">
                {money(plan?.price ?? 0)} per seat/month · {seats} seats · renews on {shortDate(renewal)}
              </span>
              <span className="mt-2 text-title tabular-nums">{money((plan?.price ?? 0) * seats)} <span className="text-body-sm text-muted-foreground">/month</span></span>
            </div>
            <Dialog onOpenChange={(open) => open && setChoice(current)}>
              <DialogTrigger render={<Button variant="outline" />}>Change plan</DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Choose a plan</DialogTitle>
                  <DialogDescription>The change takes effect immediately. The difference is prorated.</DialogDescription>
                </DialogHeader>
                <RadioGroup value={choice} onValueChange={(value) => setChoice(String(value))} aria-label="Plan">
                  {plans.map((item) => (
                    <label key={item.id} className={cn("flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors", choice === item.id ? "border-primary bg-fenix-blue-3/40" : "border-border hover:bg-accent/40")}>
                      <RadioGroupItem value={item.id} />
                      <span className="flex flex-1 flex-col">
                        <span className="text-body-sm font-medium">{item.name}</span>
                        <span className="text-caption text-muted-foreground">{item.features}</span>
                      </span>
                      <span className="text-body-sm tabular-nums">{item.price === 0 ? "Free" : `${money(item.price)}/seat`}</span>
                    </label>
                  ))}
                </RadioGroup>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
                  <DialogClose
                    render={
                      <Button
                        disabled={choice === current}
                        onClick={() => {
                          setCurrent(choice);
                          toast.success(`Plan changed to ${plans.find((item) => item.id === choice)?.name}`);
                        }}
                      />
                    }
                  >
                    Confirm
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </SettingsSection>
      <SettingsSection title="Usage" description="Resets on the first of every month.">
        <div className="grid gap-4 sm:grid-cols-3">
          <Meter label="Seats · 24 of 30" value={80} />
          <Meter label="Storage · 46 of 100 GB" value={46} />
          <Meter label="API calls · 910k of 1M" value={91} />
        </div>
      </SettingsSection>
      <SettingsSection title="Payment methods">
        <ul className="flex flex-col gap-2">
          {methods.map((method) => (
            <li key={method.id} className="flex items-center gap-4 rounded-2xl border border-border bg-card px-4 py-3">
              <span className="flex h-8 w-12 items-center justify-center rounded-md bg-muted text-muted-foreground">
                <CreditCard className="size-4" aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="flex items-center gap-2 text-body-sm font-medium">
                  {method.brand} ending in {method.last4}
                  {defaultMethod === method.id && (
                    <Badge variant="soft" size="sm">
                      Default
                    </Badge>
                  )}
                </span>
                <span className="text-caption text-muted-foreground">Expires {method.expiry}</span>
              </span>
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="ghost" size="sm" />}>Manage</DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem disabled={defaultMethod === method.id} onClick={() => setDefaultMethod(method.id)}>
                    <Check />
                    Set as default
                  </DropdownMenuItem>
                  <DropdownMenuItem variant="destructive" disabled={defaultMethod === method.id} onClick={() => removeMethod(method)}>
                    Remove
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </li>
          ))}
        </ul>
        {onAddMethod && (
          <Button variant="outline" className="w-fit" onClick={onAddMethod}>
            <Plus />
            Add method
          </Button>
        )}
      </SettingsSection>
      <SettingsSection title="Billing details">
        <ActionPanel title="Fenix Studio Inc." description="123 Market Street, New York, NY 10001 · Tax ID 00-0000000 · billing@fenix.example" action={onEditDetails && <Button variant="outline" size="sm" onClick={onEditDetails}>Edit</Button>} />
      </SettingsSection>
      <SettingsSection title="Invoices">
        <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {invoices.map((invoice) => (
            <li key={invoice.id} className="flex items-center gap-4 px-4 py-3">
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-mono text-body-sm">{invoice.id}</span>
                <span className="text-caption text-muted-foreground">{shortDate(invoice.date)}</span>
              </span>
              <Badge variant="success" size="sm">
                Paid
              </Badge>
              <span className="w-20 text-right text-body-sm tabular-nums">{money(invoice.amount)}</span>
              {onDownloadInvoice && (
                <Button variant="ghost" size="icon-sm" aria-label={`Download invoice ${invoice.id}`} onClick={() => onDownloadInvoice(invoice.id)}>
                  <Download />
                </Button>
              )}
            </li>
          ))}
        </ul>
      </SettingsSection>
    </div>
  );
}

export { SettingsBilling };
