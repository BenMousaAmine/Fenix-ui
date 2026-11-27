"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useCart } from "@/registry/fenix-ui/blocks/cart";
import { CategoryPreview } from "@/registry/fenix-ui/blocks/category-preview";
import { products, type Product } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { Newsletter } from "@/registry/fenix-ui/blocks/newsletter";
import { ProductArt } from "@/registry/fenix-ui/blocks/product-art";
import { ProductCard } from "@/registry/fenix-ui/blocks/product-card";
import { PromoSection } from "@/registry/fenix-ui/blocks/promo-section";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { ShopTheLook } from "@/registry/fenix-ui/blocks/shop-the-look";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";
import { TemplateLink, useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

export default function NegozioHome() {
  const to = useTemplateHref();
  const cart = useCart();
  const router = useRouter();
  const productHref = (product: Product) => to(`/prodotto?id=${product.id}`);
  const best = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 4);

  return (
    <>
      <section className="overflow-hidden border-b border-border">
        <BlockContainer className="grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div className="flex flex-col items-start gap-6">
            <span className="rounded-full bg-fenix-blue-3 px-3 py-1 text-caption font-semibold text-fenix-blue-11">Collezione inverno 2026</span>
            <h1 className="text-display text-balance tracking-tight">Capi fatti per durare, non per una stagione.</h1>
            <p className="max-w-md text-body-lg text-muted-foreground">Materiali naturali, laboratori che conosciamo per nome e riparazioni gratuite per due anni.</p>
            <div className="flex flex-wrap gap-3">
              <TemplateLink href="/categoria" className={buttonVariants({ size: "lg" })}>
                Scopri i nuovi arrivi
                <ArrowRight />
              </TemplateLink>
              <TemplateLink href="/categoria?saldi=1" className={buttonVariants({ size: "lg", variant: "outline" })}>
                Saldi fino al −30%
              </TemplateLink>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[products[0], products[1], products[3], products[5]].map((product, index) =>
              product ? (
                <TemplateLink key={product.id} href={`/prodotto?id=${product.id}`} className={index % 2 ? "translate-y-8" : ""} aria-label={product.name}>
                  <ProductArt icon={product.icon} hue={product.hue} className="rounded-3xl shadow-lg" />
                </TemplateLink>
              ) : null,
            )}
          </div>
        </BlockContainer>
      </section>
      <CategoryPreview categories={[
        { name: "Abbigliamento", count: 128, icon: "shirt", hue: 70, href: to("/categoria?c=Abbigliamento") },
        { name: "Scarpe", count: 54, icon: "shoe", hue: 30, href: to("/categoria?c=Scarpe") },
        { name: "Accessori", count: 96, icon: "backpack", hue: 160, href: to("/categoria?c=Accessori") },
        { name: "Casa", count: 41, icon: "lamp", hue: 50, href: to("/categoria?c=Casa") },
        { name: "Elettronica", count: 23, icon: "headphones", hue: 262, href: to("/categoria?c=Elettronica") },
      ]} />
      <section className="py-16">
        <BlockContainer>
          <div className="flex items-end justify-between gap-4">
            <SectionHeading title="I più amati" description="Quelli che i clienti ricomprano." align="start" />
            <TemplateLink href="/categoria" className={buttonVariants({ variant: "outline" })}>
              Vedi tutto
            </TemplateLink>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
            {best.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} href={productHref(product)} onAdd={(item, color) => (item.sizes ? router.push(productHref(item)) : cart.add(item, { color }))} />
              </li>
            ))}
          </ul>
        </BlockContainer>
      </section>
      <ShopTheLook />
      <PromoSection />
      <Newsletter />
    </>
  );
}
