"use client";

import { Faq } from "@/registry/fenix-ui/blocks/faq";
import { Returns } from "@/registry/fenix-ui/blocks/returns";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { StoreLocator } from "@/registry/fenix-ui/blocks/store-locator";

export default function StoreReturns() {
  return (
    <>
      <div className="px-[var(--fenix-gutter)] py-12">
        <Returns />
      </div>
      <section className="border-t border-border py-16">
        <BlockContainer className="flex flex-col gap-6">
          <div>
            <h2 className="text-title">Prefer a store?</h2>
            <p className="text-body text-muted-foreground">You can return online purchases at any Atelier store.</p>
          </div>
          <StoreLocator />
        </BlockContainer>
      </section>
      <Faq
        eyebrow="Returns"
        title="Returns FAQ"
        items={[
          { question: "How long do I have to return an item?", answer: "You have 30 days from delivery. Items must be undamaged and still have their tags." },
          { question: "Are returns free?", answer: "Yes, both at drop-off points and in our stores. We send you a prepaid label." },
          { question: "When will I get my refund?", answer: "Within 5–7 business days of receiving your package, to the original payment method." },
          { question: "Can I exchange for a different size?", answer: "Of course: choose an exchange instead of a refund and we ship the new size right away." },
        ]}
      />
    </>
  );
}
