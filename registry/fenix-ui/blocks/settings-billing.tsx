"use client";

import { useState } from "react";
import { Check, CreditCard, Download, Plus, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { euro, shortDate } from "@/registry/fenix-ui/blocks/app-demo-data";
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
  { id: "starter", name: "Starter", price: 0, features: "3 persone, report di base" },
  { id: "pro", name: "Pro", price: 19, features: "Persone illimitate, automazioni" },
  { id: "business", name: "Business", price: 39, features: "SSO, ruoli avanzati, supporto dedicato" },
];

const invoices = [
  { id: "F-2026-118", date: "2026-11-01", amount: 936 },
  { id: "F-2026-097", date: "2026-10-01", amount: 936 },
  { id: "F-2026-081", date: "2026-09-01", amount: 858 },
  { id: "F-2026-063", date: "2026-08-01", amount: 858 },
];

type SettingsBillingProps = {
  seats?: number;
  renewal?: string;
  className?: string;
};

function SettingsBilling({ seats = 24, renewal = "2026-12-01", className }: SettingsBillingProps) {
  const [current, setCurrent] = useState("business");
  const [choice, setChoice] = useState("business");
  const [methods, setMethods] = useState<Array<PaymentMethod>>([
    { id: "m1", brand: "Visa", last4: "4242", expiry: "08/28" },
    { id: "m2", brand: "Mastercard", last4: "5454", expiry: "02/27" },
  ]);
  const [defaultMethod, setDefaultMethod] = useState("m1");
  const plan = plans.find((item) => item.id === current) ?? plans[2];

  return (
    <div data-slot="settings-billing" className={cn("flex flex-col", className)}>
      <SettingsSection title="Piano">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-5">
          <div aria-hidden="true" className="absolute -right-16 -top-16 size-48 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--fenix-blue-9)_25%,transparent),transparent)]" />
          <div className="relative flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="flex items-center gap-2 text-title-sm">
                <Sparkles className="size-4 text-primary" aria-hidden="true" />
                Piano {plan?.name}
              </span>
              <span className="text-body-sm text-muted-foreground">
                {euro(plan?.price ?? 0)} a persona al mese · {seats} posti · si rinnova il {shortDate(renewal)}
              </span>
              <span className="mt-2 text-title tabular-nums">{euro((plan?.price ?? 0) * seats)} <span className="text-body-sm text-muted-foreground">/mese</span></span>
            </div>
            <Dialog onOpenChange={(open) => open && setChoice(current)}>
              <DialogTrigger render={<Button variant="outline" />}>Cambia piano</DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Scegli il piano</DialogTitle>
                  <DialogDescription>Il cambio vale da subito. La differenza viene calcolata in proporzione.</DialogDescription>
                </DialogHeader>
                <RadioGroup value={choice} onValueChange={(value) => setChoice(String(value))} aria-label="Piano">
                  {plans.map((item) => (
                    <label key={item.id} className={cn("flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors", choice === item.id ? "border-primary bg-fenix-blue-3/40" : "border-border hover:bg-accent/40")}>
                      <RadioGroupItem value={item.id} />
                      <span className="flex flex-1 flex-col">
                        <span className="text-body-sm font-medium">{item.name}</span>
                        <span className="text-caption text-muted-foreground">{item.features}</span>
                      </span>
                      <span className="text-body-sm tabular-nums">{item.price === 0 ? "Gratis" : `${euro(item.price)}/persona`}</span>
                    </label>
                  ))}
                </RadioGroup>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline" />}>Annulla</DialogClose>
                  <DialogClose
                    render={
                      <Button
                        disabled={choice === current}
                        onClick={() => {
                          setCurrent(choice);
                          toast.success(`Piano cambiato in ${plans.find((item) => item.id === choice)?.name}`);
                        }}
                      />
                    }
                  >
                    Conferma
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </SettingsSection>
      <SettingsSection title="Utilizzo" description="Si azzera il primo di ogni mese.">
        <div className="grid gap-4 sm:grid-cols-3">
          <Meter label="Posti · 24 di 30" value={80} />
          <Meter label="Spazio · 46 di 100 GB" value={46} />
          <Meter label="Chiamate API · 910k di 1M" value={91} />
        </div>
      </SettingsSection>
      <SettingsSection title="Metodi di pagamento">
        <ul className="flex flex-col gap-2">
          {methods.map((method) => (
            <li key={method.id} className="flex items-center gap-4 rounded-2xl border border-border bg-card px-4 py-3">
              <span className="flex h-8 w-12 items-center justify-center rounded-md bg-muted text-muted-foreground">
                <CreditCard className="size-4" aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="flex items-center gap-2 text-body-sm font-medium">
                  {method.brand} che finisce con {method.last4}
                  {defaultMethod === method.id && (
                    <Badge variant="soft" size="sm">
                      Predefinito
                    </Badge>
                  )}
                </span>
                <span className="text-caption text-muted-foreground">Scade {method.expiry}</span>
              </span>
              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="ghost" size="sm" />}>Gestisci</DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem disabled={defaultMethod === method.id} onClick={() => setDefaultMethod(method.id)}>
                    <Check />
                    Imposta come predefinito
                  </DropdownMenuItem>
                  <DropdownMenuItem variant="destructive" disabled={defaultMethod === method.id} onClick={() => setMethods((list) => list.filter((item) => item.id !== method.id))}>
                    Rimuovi
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </li>
          ))}
        </ul>
        <Button variant="outline" className="w-fit" onClick={() => toast("Ti portiamo alla pagina sicura del fornitore dei pagamenti")}>
          <Plus />
          Aggiungi metodo
        </Button>
      </SettingsSection>
      <SettingsSection title="Dati di fatturazione">
        <ActionPanel title="Fenix Studio Srl" description="Via dell'Esempio 12, 20100 Milano · P. IVA IT 00000000000 · fatture@fenix.example" action={<Button variant="outline" size="sm">Modifica</Button>} />
      </SettingsSection>
      <SettingsSection title="Fatture">
        <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {invoices.map((invoice) => (
            <li key={invoice.id} className="flex items-center gap-4 px-4 py-3">
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-mono text-body-sm">{invoice.id}</span>
                <span className="text-caption text-muted-foreground">{shortDate(invoice.date)}</span>
              </span>
              <Badge variant="success" size="sm">
                Pagata
              </Badge>
              <span className="w-20 text-right text-body-sm tabular-nums">{euro(invoice.amount)}</span>
              <Button variant="ghost" size="icon-sm" aria-label={`Scarica la fattura ${invoice.id}`} onClick={() => toast(`Scarico ${invoice.id}.pdf`)}>
                <Download />
              </Button>
            </li>
          ))}
        </ul>
      </SettingsSection>
    </div>
  );
}

export { SettingsBilling };
