import type { LucideIcon } from "lucide-react";
import { Headset, Leaf, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";

type Benefit = { icon: LucideIcon; title: string; text: string };

type PurchaseBenefitsProps = {
  benefits?: ReadonlyArray<Benefit>;
  variant?: "row" | "cards";
  className?: string;
};

const defaultBenefits: ReadonlyArray<Benefit> = [
  { icon: Truck, title: "Spedizione gratuita", text: "Sopra 79 €, in 1–3 giorni" },
  { icon: RotateCcw, title: "Reso in 30 giorni", text: "Gratuito, senza domande" },
  { icon: ShieldCheck, title: "Pagamenti sicuri", text: "Carte, PayPal e bonifico" },
  { icon: Headset, title: "Assistenza vera", text: "Persone, in italiano, 7 giorni su 7" },
  { icon: Leaf, title: "Imballi riciclati", text: "Zero plastica dal 2024" },
];

function PurchaseBenefits({ benefits = defaultBenefits, variant = "row", className }: PurchaseBenefitsProps) {
  return (
    <section data-slot="purchase-benefits" aria-label="Vantaggi d'acquisto" className={cn("py-10", className)}>
      <BlockContainer>
        <ul className={cn(variant === "row" ? "grid grid-cols-2 gap-x-6 gap-y-8 border-y border-border py-8 md:grid-cols-5" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-5")}>
          {benefits.map((benefit) => (
            <li key={benefit.title} className={cn("flex gap-3", variant === "row" ? "flex-col items-center text-center md:flex-row md:items-start md:text-left" : "flex-col rounded-3xl border border-border bg-card p-5")}>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-fenix-blue-3 text-fenix-blue-11">
                <benefit.icon className="size-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="text-body-sm font-medium">{benefit.title}</span>
                <span className="text-caption text-muted-foreground">{benefit.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </BlockContainer>
    </section>
  );
}

export { PurchaseBenefits };
