"use client";

import { useState, type ReactNode } from "react";
import { AppDownload } from "@/registry/fenix-ui/blocks/app-download";
import { Blog } from "@/registry/fenix-ui/blocks/blog";
import { BookDemo } from "@/registry/fenix-ui/blocks/book-demo";
import { Careers } from "@/registry/fenix-ui/blocks/careers";
import { Changelog } from "@/registry/fenix-ui/blocks/changelog";
import { Contact } from "@/registry/fenix-ui/blocks/contact";
import { CookieBanner } from "@/registry/fenix-ui/blocks/cookie-banner";
import { Cta } from "@/registry/fenix-ui/blocks/cta";
import { Faq } from "@/registry/fenix-ui/blocks/faq";
import { Footer } from "@/registry/fenix-ui/blocks/footer";
import { Newsletter } from "@/registry/fenix-ui/blocks/newsletter";
import { Pricing } from "@/registry/fenix-ui/blocks/pricing";
import { PricingTable } from "@/registry/fenix-ui/blocks/pricing-table";
import { PromoPopup } from "@/registry/fenix-ui/blocks/promo-popup";
import { Team } from "@/registry/fenix-ui/blocks/team";
import { TestimonialsCarousel } from "@/registry/fenix-ui/blocks/testimonials-carousel";
import { TestimonialsMarquee } from "@/registry/fenix-ui/blocks/testimonials-marquee";
import { TestimonialsWall } from "@/registry/fenix-ui/blocks/testimonials-wall";
import { Button } from "@/registry/fenix-ui/ui/button";
import { BlockFrame } from "@/components/showcase/blocks-frame";

function Resettable({ name, title, render }: { name: string; title: string; render: (key: number) => ReactNode }) {
  const [key, setKey] = useState(0);
  return (
    <BlockFrame name={name} title={title} onReset={() => setKey((value) => value + 1)}>
      {render(key)}
    </BlockFrame>
  );
}

export function BlocksClosing() {
  const [promo, setPromo] = useState(false);
  const [promoKey, setPromoKey] = useState(0);

  return (
    <div>
      <Resettable name="testimonials-wall" title="Testimonianze · muro" render={(key) => <TestimonialsWall key={key} />} />
      <BlockFrame name="testimonials-carousel" title="Testimonianze · carousel">
        <TestimonialsCarousel />
      </BlockFrame>
      <BlockFrame name="testimonials-marquee" title="Testimonianze · marquee">
        <TestimonialsMarquee />
      </BlockFrame>
      <BlockFrame name="pricing" title="Pricing">
        <Pricing />
      </BlockFrame>
      <BlockFrame name="pricing-table" title="Tabella di confronto dei piani">
        <PricingTable />
      </BlockFrame>
      <BlockFrame name="faq" title="FAQ">
        <Faq />
      </BlockFrame>
      <BlockFrame name="cta" title="CTA finale">
        <Cta />
      </BlockFrame>
      <Resettable name="newsletter" title="Newsletter" render={(key) => <Newsletter key={key} />} />
      <Resettable name="book-demo" title="Prenota una demo" render={(key) => <BookDemo key={key} />} />
      <BlockFrame name="team" title="Team">
        <Team />
      </BlockFrame>
      <BlockFrame name="careers" title="Lavora con noi">
        <Careers />
      </BlockFrame>
      <BlockFrame name="blog" title="Blog">
        <Blog />
      </BlockFrame>
      <BlockFrame name="changelog" title="Changelog">
        <Changelog />
      </BlockFrame>
      <Resettable name="contact" title="Contatti" render={(key) => <Contact key={key} />} />
      <BlockFrame name="app-download" title="Scarica l'app">
        <AppDownload />
      </BlockFrame>
      <Resettable name="footer" title="Footer grande" render={(key) => <Footer key={key} />} />
      <Resettable
        name="cookie-banner"
        title="Cookie banner"
        render={(key) => (
          <div className="flex min-h-72 items-end bg-muted/40 p-[var(--fenix-gutter)]">
            <CookieBanner key={key} placement="inline" storageKey={null} />
          </div>
        )}
      />
      <BlockFrame
        name="promo-popup"
        title="Popup promozionale"
        actions={
          <Button
            size="xs"
            onClick={() => {
              setPromoKey((value) => value + 1);
              setPromo(true);
            }}
          >
            Apri il popup
          </Button>
        }
      >
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-10 text-body-sm text-muted-foreground">
          Si apre quando il cursore esce dalla pagina, dopo un ritardo o da codice. Qui lo apri con il bottone in alto a destra.
        </div>
        <PromoPopup key={promoKey} trigger="manual" open={promo} onOpenChange={setPromo} />
      </BlockFrame>
    </div>
  );
}
