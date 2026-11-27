"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartOptional } from "@/registry/fenix-ui/blocks/cart";
import { price, products, type Product } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { ProductArt } from "@/registry/fenix-ui/blocks/product-art";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { Button, buttonVariants } from "@/registry/fenix-ui/ui/button";
import { toast } from "@/registry/fenix-ui/ui/toast";

type PromoSectionProps = {
  title?: string;
  description?: string;
  endsAt?: Date;
  bundle?: ReadonlyArray<Product>;
  bundleDiscount?: number;
  className?: string;
};

function useCountdown(target: number) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, target - Date.now()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [target]);
  if (left === null) return null;
  return { hours: Math.floor(left / 3_600_000), minutes: Math.floor(left / 60_000) % 60, seconds: Math.floor(left / 1000) % 60 };
}

function PromoSection({ title = "Black Friday: −30% su tutto il catalogo", description = "Solo fino a mezzanotte, spedizione gratuita compresa.", endsAt, bundle = [products[3], products[8], products[6]].filter((item): item is Product => Boolean(item)), bundleDiscount = 0.2, className }: PromoSectionProps) {
  const cart = useCartOptional();
  const [target] = useState(() => (endsAt ?? new Date(Date.now() + 9 * 3_600_000 + 27 * 60_000)).getTime());
  const time = useCountdown(target);
  const full = bundle.reduce((total, product) => total + product.price, 0);
  const discounted = Math.round(full * (1 - bundleDiscount));
  const pad = (value: number) => String(value).padStart(2, "0");

  const addBundle = () => {
    if (cart) bundle.forEach((product, index) => cart.add(product, { color: product.colors[0]?.name, openCart: index === bundle.length - 1 }));
    else toast.success("Kit aggiunto al carrello");
  };

  return (
    <section data-slot="promo-section" className={cn("py-16", className)}>
      <BlockContainer className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="relative isolate flex flex-col justify-between gap-8 overflow-hidden rounded-[2rem] bg-fenix-black p-8 text-fenix-white ring-1 ring-white/10 sm:p-10">
          <div aria-hidden="true" className="absolute -right-20 -top-20 -z-10 size-80 rounded-full bg-[radial-gradient(closest-side,oklch(0.65_0.22_25/0.7),transparent)]" />
          <div className="flex flex-col gap-3">
            <span className="w-fit rounded-full bg-white/15 px-3 py-1 text-caption font-semibold uppercase tracking-wider">Offerta a tempo</span>
            <h2 className="max-w-md text-balance text-display-sm tracking-tight">{title}</h2>
            <p className="text-body text-white/70">{description}</p>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex gap-2" role="timer" aria-label={time ? `Mancano ${time.hours} ore e ${time.minutes} minuti` : "Conto alla rovescia"}>
              {(["hours", "minutes", "seconds"] as const).map((unit, index) => (
                <span key={unit} className="flex flex-col items-center gap-1">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-title tabular-nums">{time ? pad(time[unit]) : "--"}</span>
                  <span className="text-caption text-white/60">{["ore", "min", "sec"][index]}</span>
                </span>
              ))}
            </div>
            <a href="#" className={cn(buttonVariants({ size: "lg" }), "bg-white text-black hover:bg-white/90")}>
              Vai ai saldi
              <ArrowRight />
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-5 rounded-[2rem] border border-border bg-card p-6">
          <div>
            <p className="text-caption font-semibold uppercase tracking-wider text-primary">Kit da viaggio</p>
            <h3 className="mt-1 text-title-sm">Compra insieme e risparmia il {Math.round(bundleDiscount * 100)}%</h3>
          </div>
          <ul className="flex items-center gap-2">
            {bundle.map((product, index) => (
              <li key={product.id} className="flex flex-1 items-center gap-2">
                {index > 0 && <Plus className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />}
                <ProductArt icon={product.icon} hue={product.hue} label={product.name} className="flex-1 rounded-2xl" />
              </li>
            ))}
          </ul>
          <ul className="flex flex-col gap-1 text-body-sm">
            {bundle.map((product) => (
              <li key={product.id} className="flex justify-between gap-3">
                <span className="truncate text-muted-foreground">{product.name}</span>
                <span className="tabular-nums">{price(product.price)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
            <p className="flex items-baseline gap-2">
              <span className="text-title tabular-nums">{price(discounted)}</span>
              <span className="text-body-sm tabular-nums text-muted-foreground line-through">{price(full)}</span>
            </p>
            <Button onClick={addBundle}>Aggiungi il kit</Button>
          </div>
        </div>
      </BlockContainer>
    </section>
  );
}

export { PromoSection };
