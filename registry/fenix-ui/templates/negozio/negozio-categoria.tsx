"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CategoryPage } from "@/registry/fenix-ui/blocks/category-page";
import { products, type Product } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { RecentlyViewed } from "@/registry/fenix-ui/blocks/recently-viewed";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

const descriptions: Record<string, string> = {
  Abbigliamento: "Giacche, maglie e pantaloni in fibre naturali, cuciti per durare anni.",
  Scarpe: "Pelle conciata al vegetale e suole risuolabili.",
  Accessori: "Zaini, occhiali, orologi e tutto quello che ti porti dietro.",
  Casa: "Ceramiche e lampade fatte a mano in piccoli laboratori italiani.",
  Elettronica: "Pochi oggetti, scelti perché funzionano bene e si riparano.",
  Gioielli: "Argento riciclato e chiusure anallergiche.",
};

function Category() {
  const params = useSearchParams();
  const to = useTemplateHref();
  const category = params.get("c");
  const sale = params.get("saldi") === "1";
  const list = products.filter((product) => (!category || product.category === category) && (!sale || Boolean(product.compareAt)));
  const title = sale ? "Saldi" : (category ?? "Nuovi arrivi");
  const description = sale ? "Fino al −30% su capi selezionati, finché ci sono taglie." : category ? (descriptions[category] ?? "") : "Capi e accessori pensati per durare, scelti dal nostro team.";
  const productHref = (product: Product) => to(`/prodotto?id=${product.id}`);

  return (
    <>
      <CategoryPage key={`${category}-${sale}`} title={title} description={description} products={list.length ? list : products} productHref={productHref} />
      <section className="pb-16">
        <BlockContainer>
          <RecentlyViewed productHref={productHref} />
        </BlockContainer>
      </section>
    </>
  );
}

export default function NegozioCategoria() {
  return (
    <Suspense>
      <Category />
    </Suspense>
  );
}
