"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/registry/fenix-ui/blocks/cart";
import { Checkout } from "@/registry/fenix-ui/blocks/checkout";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";
import { TemplateLink } from "@/registry/fenix-ui/templates/template-link";

export default function NegozioCheckout() {
  const cart = useCart();
  const [started] = useState(cart.lines.length > 0);
  if (!started) {
    return (
      <section className="mx-auto flex max-w-md flex-col items-center gap-4 px-[var(--fenix-gutter)] py-24 text-center">
        <ShoppingBag className="size-10 text-muted-foreground" aria-hidden="true" />
        <h1 className="text-title">Il carrello è vuoto</h1>
        <p className="text-body text-muted-foreground">Aggiungi qualcosa e torna qui per completare l&apos;ordine.</p>
        <TemplateLink href="/categoria" className={buttonVariants()}>
          Vai al negozio
        </TemplateLink>
      </section>
    );
  }
  return <Checkout lines={cart.lines} />;
}
