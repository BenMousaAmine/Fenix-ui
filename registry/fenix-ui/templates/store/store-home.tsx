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

export default function StoreHome() {
  const to = useTemplateHref();
  const cart = useCart();
  const router = useRouter();
  const productHref = (product: Product) => to(`/product?id=${product.id}`);
  const best = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 4);

  return (
    <>
      <section className="overflow-hidden border-b border-border">
        <BlockContainer className="grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div className="flex flex-col items-start gap-6">
            <span className="rounded-full bg-fenix-blue-3 px-3 py-1 text-caption font-semibold text-fenix-blue-11">Winter 2026 collection</span>
            <h1 className="text-display text-balance tracking-tight">Clothes made to last, not for one season.</h1>
            <p className="max-w-md text-body-lg text-muted-foreground">Natural materials, workshops we know by name and free repairs for two years.</p>
            <div className="flex flex-wrap gap-3">
              <TemplateLink href="/category" className={buttonVariants({ size: "lg" })}>
                Shop new arrivals
                <ArrowRight />
              </TemplateLink>
              <TemplateLink href="/category?sale=1" className={buttonVariants({ size: "lg", variant: "outline" })}>
                Up to 30% off
              </TemplateLink>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[products[0], products[1], products[3], products[5]].map((product, index) =>
              product ? (
                <TemplateLink key={product.id} href={`/product?id=${product.id}`} className={index % 2 ? "translate-y-8" : ""} aria-label={product.name}>
                  <ProductArt icon={product.icon} hue={product.hue} className="rounded-3xl shadow-lg" />
                </TemplateLink>
              ) : null,
            )}
          </div>
        </BlockContainer>
      </section>
      <CategoryPreview categories={[
        { name: "Clothing", count: 128, icon: "shirt", hue: 70, href: to("/category?c=Clothing") },
        { name: "Shoes", count: 54, icon: "shoe", hue: 30, href: to("/category?c=Shoes") },
        { name: "Accessories", count: 96, icon: "backpack", hue: 160, href: to("/category?c=Accessories") },
        { name: "Home", count: 41, icon: "lamp", hue: 50, href: to("/category?c=Home") },
        { name: "Electronics", count: 23, icon: "headphones", hue: 262, href: to("/category?c=Electronics") },
      ]} />
      <section className="py-16">
        <BlockContainer>
          <div className="flex items-end justify-between gap-4">
            <SectionHeading title="Best sellers" description="The ones customers buy again." align="start" />
            <TemplateLink href="/category" className={buttonVariants({ variant: "outline" })}>
              View all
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
