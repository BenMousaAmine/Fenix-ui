"use client";

import { useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { CreditCard, Gift, Heart, LogOut, MapPin, Package, Pencil, Plus, RotateCcw, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { products } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { OrderHistory } from "@/registry/fenix-ui/blocks/order-history";
import { ProductCard } from "@/registry/fenix-ui/blocks/product-card";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Progress } from "@/registry/fenix-ui/ui/progress";

type Section = "panoramica" | "ordini" | "preferiti" | "indirizzi";

const nav: ReadonlyArray<{ id: Section; label: string; icon: LucideIcon }> = [
  { id: "panoramica", label: "Panoramica", icon: User },
  { id: "ordini", label: "Ordini", icon: Package },
  { id: "preferiti", label: "Preferiti", icon: Heart },
  { id: "indirizzi", label: "Indirizzi e pagamenti", icon: MapPin },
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

function CustomerAccount({ name = "Giulia", points = 1240, nextTier = 2000, className }: { name?: string; points?: number; nextTier?: number; className?: string }) {
  const [section, setSection] = useState<Section>("panoramica");

  const addresses = (
    <Panel
      title="Indirizzi"
      action={
        <Button variant="ghost" size="sm">
          <Plus />
          Aggiungi
        </Button>
      }
    >
      <ul className="grid gap-3 sm:grid-cols-2">
        {[
          { label: "Casa", lines: ["Giulia Rinaldi", "Via dell'Esempio 12", "20100 Milano MI"], default: true },
          { label: "Ufficio", lines: ["Fenix Studio Srl", "Corso di Prova 8", "20121 Milano MI"], default: false },
        ].map((address) => (
          <li key={address.label} className="flex flex-col gap-1 rounded-2xl border border-border p-4 text-body-sm">
            <span className="flex items-center justify-between gap-2">
              <span className="font-medium">{address.label}</span>
              {address.default ? (
                <Badge variant="soft" size="sm">
                  Predefinito
                </Badge>
              ) : (
                <Button variant="ghost" size="icon-xs" aria-label={`Modifica ${address.label}`}>
                  <Pencil />
                </Button>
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
    <Panel title="Metodi di pagamento">
      <ul className="flex flex-col gap-2">
        {[
          { label: "Visa che finisce con 4242", meta: "Scade 08/28" },
          { label: "PayPal", meta: "giulia@fenix.example" },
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
      <nav aria-label="Area cliente" className="-mx-[var(--fenix-gutter)] flex gap-1 overflow-x-auto px-[var(--fenix-gutter)] [scrollbar-width:none] lg:mx-0 lg:flex-col lg:px-0">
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
        <button type="button" className="flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-left text-body-sm text-muted-foreground transition-colors hover:text-danger-text lg:mt-4">
          <LogOut className="size-4" aria-hidden="true" />
          Esci
        </button>
      </nav>
      <div className="flex min-w-0 flex-col gap-6">
        {section === "panoramica" && (
          <>
            <div>
              <h1 className="text-title-lg">Ciao {name}</h1>
              <p className="text-body-sm text-muted-foreground">Cliente dal 2023 · 14 ordini</p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <Panel title="Punti fedeltà" className="md:col-span-2">
                <div className="flex items-end justify-between gap-4">
                  <span className="text-display-sm tabular-nums tracking-tight">{points.toLocaleString("it-IT", { useGrouping: "always" })}</span>
                  <span className="pb-1 text-footnote text-muted-foreground">Livello Argento</span>
                </div>
                <Progress value={(points / nextTier) * 100} aria-label="Punti verso il livello Oro" />
                <p className="text-footnote text-muted-foreground">Ancora {(nextTier - points).toLocaleString("it-IT", { useGrouping: "always" })} punti per il livello Oro e la spedizione express gratuita.</p>
              </Panel>
              <Panel title="Il tuo buono">
                <span className="flex items-center gap-2 text-title-sm">
                  <Gift className="size-5 text-primary" aria-hidden="true" />
                  10 € di sconto
                </span>
                <p className="text-footnote text-muted-foreground">Valido fino al 31 dicembre su una spesa di almeno 50 €.</p>
                <code className="w-fit rounded-lg bg-muted px-2 py-1 font-mono text-footnote">GIULIA10</code>
              </Panel>
            </div>
            <OrderHistory />
            <div className="grid gap-4 md:grid-cols-2">
              {addresses}
              <Panel title="Resi">
                <p className="flex items-center gap-2 text-body-sm text-muted-foreground">
                  <RotateCcw className="size-4" aria-hidden="true" />
                  Hai 30 giorni per restituire gli ultimi acquisti.
                </p>
                <Button variant="outline" size="sm" className="w-fit">
                  Avvia un reso
                </Button>
              </Panel>
            </div>
          </>
        )}
        {section === "ordini" && <OrderHistory />}
        {section === "preferiti" && (
          <>
            <h2 className="text-title-sm">Preferiti</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3">
              {products.slice(0, 6).map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          </>
        )}
        {section === "indirizzi" && (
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
