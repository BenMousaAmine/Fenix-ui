"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { findProduct, products, reviewDistribution, reviews, type Product } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { ProductPage } from "@/registry/fenix-ui/blocks/product-page";
import { RecentlyViewed } from "@/registry/fenix-ui/blocks/recently-viewed";
import { ReviewsSummary } from "@/registry/fenix-ui/blocks/reviews-summary";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

function ProductView() {
  const params = useSearchParams();
  const to = useTemplateHref();
  const product = findProduct(params.get("id") ?? "") ?? (products[0] as Product);
  const related = products.filter((item) => item.id !== product.id && item.category === product.category).concat(products.filter((item) => item.category !== product.category)).slice(0, 6);

  return (
    <>
      <ProductPage key={product.id} product={product} />
      <section id="reviews" className="scroll-mt-24 border-t border-border py-16">
        <BlockContainer>
          <h2 className="mb-8 text-title">Reviews</h2>
          <ReviewsSummary distribution={reviewDistribution} reviews={reviews} />
        </BlockContainer>
      </section>
      <section className="border-t border-border py-16">
        <BlockContainer>
          <RecentlyViewed title="You might also like" products={related} productHref={(item) => to(`/product?id=${item.id}`)} />
        </BlockContainer>
      </section>
    </>
  );
}

export default function StoreProduct() {
  return (
    <Suspense>
      <ProductView />
    </Suspense>
  );
}
