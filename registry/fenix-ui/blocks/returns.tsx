"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Check, Download, PackageOpen, Printer } from "lucide-react";
import { cn } from "@/lib/utils";
import { findProduct, orders, price, type Order } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { ProductArt } from "@/registry/fenix-ui/blocks/product-art";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/registry/fenix-ui/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { Textarea } from "@/registry/fenix-ui/ui/textarea";

const reasons = [
  { value: "taglia", label: "Taglia sbagliata" },
  { value: "colore", label: "Colore diverso dalla foto" },
  { value: "difetto", label: "Prodotto difettoso" },
  { value: "idea", label: "Ho cambiato idea" },
  { value: "altro", label: "Altro" },
];

type ReturnsProps = {
  order?: Order;
  onSubmit?: (request: { orderId: string; items: ReadonlyArray<string>; reason: string; refund: string; note: string }) => Promise<void> | void;
  className?: string;
};

function Returns({ order = orders[1] as Order, onSubmit, className }: ReturnsProps) {
  const id = useId();
  const [step, setStep] = useState<"items" | "details" | "done">("items");
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [reason, setReason] = useState("taglia");
  const [refund, setRefund] = useState("originale");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  const items = order.items.map((item) => ({ item, product: findProduct(item.productId) }));
  const amount = items.filter(({ item }) => selected.has(item.productId)).reduce((total, { item, product }) => total + (product?.price ?? 0) * item.quantity, 0);
  const credit = refund === "credito" ? Math.round(amount * 1.1) : amount;

  const toggle = (id: string) =>
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const submit = async () => {
    setLoading(true);
    if (onSubmit) await onSubmit({ orderId: order.id, items: [...selected], reason, refund, note });
    else await new Promise((resolve) => setTimeout(resolve, 700));
    setLoading(false);
    setStep("done");
  };

  return (
    <section data-slot="returns" aria-label="Reso" className={cn("mx-auto flex w-full max-w-2xl flex-col gap-6", className)}>
      <div>
        <p className="text-footnote text-muted-foreground">Ordine {order.id}</p>
        <h2 className="text-title-lg">Restituisci dei prodotti</h2>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={spring.smooth} className="flex flex-col gap-5">
          {step === "items" && (
            <>
              <p className="text-body-sm text-muted-foreground">Scegli cosa vuoi restituire. Il reso è gratuito fino all&apos;8 dicembre.</p>
              <ul className="flex flex-col gap-2">
                {items.map(({ item, product }) =>
                  product ? (
                    <li key={item.productId}>
                      <label className={cn("flex cursor-pointer items-center gap-4 rounded-2xl border p-3 transition-colors", selected.has(item.productId) ? "border-primary bg-fenix-blue-3/30" : "border-border hover:bg-accent/40")}>
                        <Checkbox checked={selected.has(item.productId)} onCheckedChange={() => toggle(item.productId)} />
                        <ProductArt icon={product.icon} hue={product.hue} className="size-16 shrink-0 rounded-xl" />
                        <span className="flex min-w-0 flex-1 flex-col">
                          <span className="truncate text-body-sm font-medium">{product.name}</span>
                          <span className="text-caption text-muted-foreground">{[item.color, item.size].filter(Boolean).join(" · ")}</span>
                        </span>
                        <span className="text-body-sm tabular-nums">{price(product.price * item.quantity)}</span>
                      </label>
                    </li>
                  ) : null,
                )}
              </ul>
              <Button className="self-end" disabled={selected.size === 0} onClick={() => setStep("details")}>
                Continua
              </Button>
            </>
          )}
          {step === "details" && (
            <>
              <div className="flex flex-col gap-1.5">
                <span id={`${id}-reason`} className="text-body-sm font-medium">
                  Motivo
                </span>
                <Select items={reasons} value={reason} onValueChange={(value) => setReason(String(value))}>
                  <SelectTrigger aria-labelledby={`${id}-reason`} className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {reasons.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor={`${id}-note`} className="text-body-sm font-medium">
                  Vuoi aggiungere qualcosa?
                </label>
                <Textarea id={`${id}-note`} value={note} onChange={(event) => setNote(event.target.value)} placeholder="Facoltativo" />
              </div>
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-body-sm font-medium">Come vuoi il rimborso?</legend>
                <RadioGroup value={refund} onValueChange={(value) => setRefund(String(value))} aria-label="Metodo di rimborso">
                  {[
                    { value: "originale", label: "Sul metodo di pagamento originale", text: `${price(amount)} in 5–7 giorni lavorativi` },
                    { value: "credito", label: "Come credito nel negozio", text: `${price(Math.round(amount * 1.1))} subito, con il 10% in più` },
                  ].map((option) => (
                    <label key={option.value} className={cn("flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors", refund === option.value ? "border-primary bg-fenix-blue-3/30" : "border-border")}>
                      <RadioGroupItem value={option.value} className="mt-0.5" />
                      <span className="flex flex-col">
                        <span className="text-body-sm font-medium">{option.label}</span>
                        <span className="text-caption text-muted-foreground">{option.text}</span>
                      </span>
                    </label>
                  ))}
                </RadioGroup>
              </fieldset>
              <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
                <Button variant="ghost" onClick={() => setStep("items")}>
                  <ArrowLeft />
                  Indietro
                </Button>
                <Button loading={loading} onClick={() => void submit()}>
                  Conferma il reso di {price(credit)}
                </Button>
              </div>
            </>
          )}
          {step === "done" && (
            <div className="flex flex-col items-center gap-4 rounded-3xl border border-border bg-card px-6 py-10 text-center" role="status">
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={spring.delight} className="flex size-14 items-center justify-center rounded-2xl bg-success-soft text-success-text">
                <Check className="size-7" aria-hidden="true" />
              </motion.span>
              <h3 className="text-title">Reso confermato</h3>
              <p className="max-w-sm text-body-sm text-muted-foreground">Stampa l&apos;etichetta, attaccala al pacco e lascialo in un punto di ritiro entro 14 giorni. Ti rimborsiamo {price(credit)} appena lo riceviamo.</p>
              <div className="flex flex-wrap justify-center gap-2">
                <Button>
                  <Printer />
                  Stampa l&apos;etichetta
                </Button>
                <Button variant="outline">
                  <Download />
                  Scarica il PDF
                </Button>
              </div>
              <p className="flex items-center gap-2 text-caption text-muted-foreground">
                <PackageOpen className="size-3.5" aria-hidden="true" />
                Usa la scatola originale se ce l&apos;hai ancora
              </p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

export { Returns };
