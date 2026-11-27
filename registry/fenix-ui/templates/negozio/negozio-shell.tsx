"use client";

import { useState, type ReactNode } from "react";
import { Menu, Search, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { CartProvider } from "@/registry/fenix-ui/blocks/cart";
import { Footer } from "@/registry/fenix-ui/blocks/footer";
import { MiniCart } from "@/registry/fenix-ui/blocks/mini-cart";
import { PurchaseBenefits } from "@/registry/fenix-ui/blocks/purchase-benefits";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/registry/fenix-ui/ui/drawer";
import { Toaster } from "@/registry/fenix-ui/ui/toast";
import { TemplateBase, TemplateLink, useTemplateHref, useTemplatePath } from "@/registry/fenix-ui/templates/template-link";

const nav = [
  { label: "Nuovi arrivi", href: "/categoria" },
  { label: "Abbigliamento", href: "/categoria?c=Abbigliamento" },
  { label: "Accessori", href: "/categoria?c=Accessori" },
  { label: "Casa", href: "/categoria?c=Casa" },
  { label: "Resi", href: "/resi" },
];

function Header() {
  const to = useTemplateHref();
  const path = useTemplatePath();
  const [open, setOpen] = useState(false);
  return (
    <>
      <p className="bg-fenix-black px-4 py-2 text-center text-caption text-fenix-white">Spedizione gratuita sopra 79 € · Reso gratuito in 30 giorni</p>
      <header data-material="frosted-regular" className="sticky top-0 z-[var(--fenix-z-sticky)] rounded-none border-x-0 border-t-0 shadow-none">
        <div className="mx-auto flex h-16 max-w-content items-center gap-4 px-[var(--fenix-gutter)]">
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Menu" onClick={() => setOpen(true)}>
            <Menu />
          </Button>
          <TemplateLink href="/" className="text-title-sm font-semibold tracking-tight">
            Bottega
          </TemplateLink>
          <nav aria-label="Categorie" className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <TemplateLink key={item.label} href={item.href} aria-current={path === item.href.split("?")[0] && item.href.indexOf("?") === -1 ? "page" : undefined} className="rounded-full px-3 py-1.5 text-body-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-foreground">
                {item.label}
              </TemplateLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <Button variant="ghost" size="icon" aria-label="Cerca">
              <Search />
            </Button>
            <TemplateLink href="/account" aria-label="Il tuo account" className={cn("flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-accent", path === "/account" && "bg-accent")}>
              <User className="size-4" />
            </TemplateLink>
            <MiniCart checkoutHref={to("/checkout")} />
          </div>
        </div>
      </header>
      <Drawer open={open} onOpenChange={setOpen} swipeDirection="left">
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Bottega</DrawerTitle>
            <DrawerDescription className="sr-only">Categorie del negozio</DrawerDescription>
          </DrawerHeader>
          <nav aria-label="Categorie" className="flex flex-col gap-1 px-2 pb-6">
            {[{ label: "Home", href: "/" }, ...nav, { label: "Il tuo account", href: "/account" }].map((item) => (
              <TemplateLink key={item.label} href={item.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-body hover:bg-accent">
                {item.label}
              </TemplateLink>
            ))}
          </nav>
        </DrawerContent>
      </Drawer>
    </>
  );
}

function Foot() {
  const to = useTemplateHref();
  return (
    <>
      <PurchaseBenefits />
      <Footer
        brand="Bottega"
        tagline="Capi e oggetti fatti per durare, scelti da persone vere."
        columns={[
          { title: "Negozio", links: [{ label: "Nuovi arrivi", href: to("/categoria") }, { label: "Abbigliamento", href: to("/categoria?c=Abbigliamento") }, { label: "Accessori", href: to("/categoria?c=Accessori") }] },
          { title: "Aiuto", links: [{ label: "Spedizioni", href: "#" }, { label: "Resi e rimborsi", href: to("/resi") }, { label: "Guida alle taglie", href: "#" }] },
          { title: "Account", links: [{ label: "I tuoi ordini", href: to("/account") }, { label: "Checkout", href: to("/checkout") }] },
        ]}
        legal="Bottega Srl · P. IVA 00000000000"
      />
    </>
  );
}

function NegozioShell({ base, children }: { base: string; children: ReactNode }) {
  return (
    <TemplateBase base={base}>
      <CartProvider initial={[{ key: "p7|Sabbia", productId: "p7", quantity: 1, color: "Sabbia" }]}>
        <Header />
        <main id="contenuto" className="min-h-[60vh]">
          {children}
        </main>
        <Foot />
        <Toaster position="bottom-right" />
      </CartProvider>
    </TemplateBase>
  );
}

export { NegozioShell };
