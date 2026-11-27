"use client";

import { Check, Repeat } from "lucide-react";
import { cn } from "@/lib/utils";
import { price } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";

type Purchase = { mode: "once" | "subscribe"; every: string };

type SubscriptionSelectorProps = {
  basePrice: number;
  discount?: number;
  value: Purchase;
  onValueChange: (value: Purchase) => void;
  frequencies?: ReadonlyArray<{ value: string; label: string }>;
  className?: string;
};

const defaultFrequencies = [
  { value: "2", label: "Ogni 2 settimane" },
  { value: "4", label: "Ogni 4 settimane" },
  { value: "8", label: "Ogni 8 settimane" },
];

function SubscriptionSelector({ basePrice, discount = 0.15, value, onValueChange, frequencies = defaultFrequencies, className }: SubscriptionSelectorProps) {
  const subscribed = Math.round(basePrice * (1 - discount) * 100) / 100;
  const option = (mode: Purchase["mode"]) => cn("flex cursor-pointer flex-col gap-3 rounded-2xl border p-4 outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50", value.mode === mode ? "border-primary bg-fenix-blue-3/40" : "border-border hover:bg-accent/40");
  const radio = (selected: boolean) => cn("flex size-5 shrink-0 items-center justify-center rounded-full border-2", selected ? "border-primary bg-primary text-primary-foreground" : "border-fenix-gray-7");

  return (
    <div data-slot="subscription-selector" role="radiogroup" aria-label="Tipo di acquisto" className={cn("flex flex-col gap-3", className)}>
      <div role="radio" tabIndex={0} aria-checked={value.mode === "once"} onClick={() => onValueChange({ ...value, mode: "once" })} onKeyDown={(event) => (event.key === " " || event.key === "Enter") && (event.preventDefault(), onValueChange({ ...value, mode: "once" }))} className={option("once")}>
        <span className="flex items-center gap-3">
          <span className={radio(value.mode === "once")}>{value.mode === "once" && <Check className="size-3" strokeWidth={3} aria-hidden="true" />}</span>
          <span className="flex-1 text-body-sm font-medium">Acquisto singolo</span>
          <span className="text-body-sm tabular-nums">{price(basePrice)}</span>
        </span>
      </div>
      <div role="radio" tabIndex={0} aria-checked={value.mode === "subscribe"} onClick={() => onValueChange({ ...value, mode: "subscribe" })} onKeyDown={(event) => (event.key === " " || event.key === "Enter") && (event.preventDefault(), onValueChange({ ...value, mode: "subscribe" }))} className={option("subscribe")}>
        <span className="flex items-center gap-3">
          <span className={radio(value.mode === "subscribe")}>{value.mode === "subscribe" && <Check className="size-3" strokeWidth={3} aria-hidden="true" />}</span>
          <span className="flex flex-1 flex-wrap items-center gap-2 text-body-sm font-medium">
            <Repeat className="size-4 text-primary" aria-hidden="true" />
            Abbonati e risparmia
            <span className="rounded-full bg-success-soft px-2 py-0.5 text-caption font-semibold text-success-text">−{Math.round(discount * 100)}%</span>
          </span>
          <span className="flex flex-col items-end">
            <span className="text-body-sm font-semibold tabular-nums">{price(subscribed)}</span>
            <span className="text-caption tabular-nums text-muted-foreground line-through">{price(basePrice)}</span>
          </span>
        </span>
        {value.mode === "subscribe" && (
          <span className="flex flex-col gap-3 pl-8" onClick={(event) => event.stopPropagation()}>
            <Select items={frequencies} value={value.every} onValueChange={(every) => onValueChange({ ...value, every: String(every) })}>
              <SelectTrigger size="sm" aria-label="Frequenza di consegna" className="w-56">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {frequencies.map((frequency) => (
                  <SelectItem key={frequency.value} value={frequency.value}>
                    {frequency.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span className="flex flex-col gap-1 text-caption text-muted-foreground">
              <span>Spedizione sempre gratuita</span>
              <span>Salta, sposta o annulla quando vuoi</span>
            </span>
          </span>
        )}
      </div>
    </div>
  );
}

export { SubscriptionSelector };
export type { Purchase };
