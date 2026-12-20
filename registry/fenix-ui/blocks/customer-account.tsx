"use client";

import { useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { CreditCard, Gift, Heart, LogOut, MapPin, Package, Pencil, Plus, RotateCcw, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { products } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { OrderHistory, type OrderHistoryProps } from "@/registry/fenix-ui/blocks/order-history";
import { ProductCard } from "@/registry/fenix-ui/blocks/product-card";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Progress } from "@/registry/fenix-ui/ui/progress";

type Section = "overview" | "orders" | "favorites" | "addresses";

const nav: ReadonlyArray<{ id: Section; label: string; icon: LucideIcon }> = [
  { id: "overview", label: "Overview", icon: User },
  { id: "orders", label: "Orders", icon: Package },
  { id: "favorites", label: "Favorites", icon: Heart },
  { id: "addresses", label: "Addresses and payments", icon: MapPin },
];

function Panel({ title, action, children, className }: { title: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("flex flex-col gap-4 rounded-3xl border border-border bg-card p-5", className)}>
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-body font-medium">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}

type CustomerAccountProps = {
  name?: string;
  points?: number;
  nextTier?: number;
  onAddAddress?: () => void;
  onEditAddress?: (label: string) => void;
  onStartReturn?: () => void;
  onDownloadInvoice?: OrderHistoryProps["onDownloadInvoice"];
  onSignOut?: () => void;
  className?: string;
};

function CustomerAccount({ name = "Emma", points = 1240, nextTier = 2000, onAddAddress, onEditAddress, onStartReturn, onDownloadInvoice, onSignOut, className }: CustomerAccountProps) {
  const [section, setSection] = useState<Section>("overview");

  const addresses = (
    <Panel
      title="Addresses"
      action={
        onAddAddress && (
          <Button variant="ghost" size="sm" onClick={onAddAddress}>
            <Plus />
            Add
          </Button>
        )
      }
    >
      <ul className="grid gap-3 sm:grid-cols-2">
        {[
          { label: "Home", lines: ["Emma Carter", "123 Market Street", "New York, NY 10001"], default: true },
          { label: "Work", lines: ["Fenix Studio Inc.", "500 Broadway", "New York, NY 10012"], default: false },
        ].map((address) => (
          <li key={address.label} className="flex flex-col gap-1 rounded-2xl border border-border p-4 text-body-sm">
            <span className="flex items-center justify-between gap-2">
              <span className="font-medium">{address.label}</span>
              {address.default ? (
                <Badge variant="soft" size="sm">
                  Default
                </Badge>
              ) : (
                onEditAddress && (
                  <Button variant="ghost" size="icon-xs" aria-label={`Edit ${address.label}`} onClick={() => onEditAddress(address.label)}>
                    <Pencil />
                  </Button>
                )
              )}
            </span>
            {address.lines.map((line) => (
              <span key={line} className="text-muted-foreground">
                {line}
              </span>
            ))}
          </li>
        ))}
      </ul>
    </Panel>
  );

  const payments = (
    <Panel title="Payment methods">
      <ul className="flex flex-col gap-2">
        {[
          { label: "Visa ending in 4242", meta: "Expires 08/28" },
          { label: "PayPal", meta: "emma@fenix.example" },
        ].map((method) => (
          <li key={method.label} className="flex items-center gap-3 rounded-2xl border border-border px-4 py-3">
            <CreditCard className="size-4 text-muted-foreground" aria-hidden="true" />
            <span className="flex flex-col">
              <span className="text-body-sm font-medium">{method.label}</span>
              <span className="text-caption text-muted-foreground">{method.meta}</span>
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );

  return (
    <div data-slot="customer-account" className={cn("mx-auto grid w-full max-w-content gap-8 px-[var(--fenix-gutter)] py-8 lg:grid-cols-[14rem_1fr]", className)}>
      <nav aria-label="Customer account" className="-mx-[var(--fenix-gutter)] flex gap-1 overflow-x-auto px-[var(--fenix-gutter)] [scrollbar-width:none] lg:mx-0 lg:flex-col lg:px-0">
        {nav.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-current={section === item.id ? "page" : undefined}
            onClick={() => setSection(item.id)}
            className="flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-left text-body-sm text-muted-foreground outline-none transition-colors hover:bg-accent/60 hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <item.icon className="size-4" aria-hidden="true" />
            {item.label}
          </button>
        ))}
        {onSignOut && (
          <button type="button" onClick={onSignOut} className="flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-left text-body-sm text-muted-foreground outline-none transition-colors hover:text-danger-text focus-visible:ring-3 focus-visible:ring-ring/50 lg:mt-4">
            <LogOut className="size-4" aria-hidden="true" />
            Sign out
          </button>
        )}
      </nav>
      <div className="flex min-w-0 flex-col gap-6">
        {section === "overview" && (
          <>
            <div>
              <h1 className="text-title-lg">Hi {name}</h1>
              <p className="text-body-sm text-muted-foreground">Customer since 2023 · 14 orders</p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <Panel title="Loyalty points" className="md:col-span-2">
                <div className="flex items-end justify-between gap-4">
                  <span className="text-display-sm tabular-nums tracking-tight">{points.toLocaleString("en-US", { useGrouping: "always" })}</span>
                  <span className="pb-1 text-footnote text-muted-foreground">Silver tier</span>
                </div>
                <Progress value={(points / nextTier) * 100} aria-label="Points toward Gold tier" />
                <p className="text-footnote text-muted-foreground">{(nextTier - points).toLocaleString("en-US", { useGrouping: "always" })} more points to reach Gold and get free express shipping.</p>
              </Panel>
              <Panel title="Your voucher">
                <span className="flex items-center gap-2 text-title-sm">
                  <Gift className="size-5 text-primary" aria-hidden="true" />
                  $10 off
                </span>
                <p className="text-footnote text-muted-foreground">Valid until December 31 on orders of $50 or more.</p>
                <code className="w-fit rounded-lg bg-muted px-2 py-1 font-mono text-footnote">EMMA10</code>
              </Panel>
            </div>
            <OrderHistory onDownloadInvoice={onDownloadInvoice} />
            <div className="grid gap-4 md:grid-cols-2">
              {addresses}
              <Panel title="Returns">
                <p className="flex items-center gap-2 text-body-sm text-muted-foreground">
                  <RotateCcw className="size-4" aria-hidden="true" />
                  You have 30 days to return your recent purchases.
                </p>
                {onStartReturn && (
                  <Button variant="outline" size="sm" className="w-fit" onClick={onStartReturn}>
                    Start a return
                  </Button>
                )}
              </Panel>
            </div>
          </>
        )}
        {section === "orders" && <OrderHistory onDownloadInvoice={onDownloadInvoice} />}
        {section === "favorites" && (
          <>
            <h2 className="text-title-sm">Favorites</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3">
              {products.slice(0, 6).map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          </>
        )}
        {section === "addresses" && (
          <>
            {addresses}
            {payments}
          </>
        )}
      </div>
    </div>
  );
}

export { CustomerAccount };
