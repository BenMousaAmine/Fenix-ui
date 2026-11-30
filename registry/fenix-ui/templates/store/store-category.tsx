"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CategoryPage } from "@/registry/fenix-ui/blocks/category-page";
import { products, type Product } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { RecentlyViewed } from "@/registry/fenix-ui/blocks/recently-viewed";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

const descriptions: Record<string, string> = {
  Clothing: "Jackets, knitwear and pants in natural fibers, sewn to last for years.",
  Shoes: "Vegetable-tanned leather and resoleable soles.",
  Accessories: "Backpacks, glasses, watches and everything you carry with you.",
  Home: "Ceramics and lamps handmade in small independent workshops.",
  Electronics: "A few products, chosen because they work well and can be repaired.",
  Jewelry: "Recycled silver and hypoallergenic clasps.",
};

function Category() {
  const params = useSearchParams();
  const to = useTemplateHref();
  const category = params.get("c");
  const sale = params.get("sale") === "1";
  const list = products.filter((product) => (!category || product.category === category) && (!sale || Boolean(product.compareAt)));
  const title = sale ? "Sale" : (category ?? "New arrivals");
  const description = sale ? "Up to 30% off selected items, while sizes last." : category ? (descriptions[category] ?? "") : "Clothing and accessories made to last, picked by our team.";
  const productHref = (product: Product) => to(`/product?id=${product.id}`);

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

export default function StoreCategory() {
  return (
    <Suspense>
      <Category />
    </Suspense>
  );
}
