"use client";

import { useState } from "react";
import { AnnouncementBar } from "@/registry/fenix-ui/blocks/announcement-bar";
import { HeroCentered } from "@/registry/fenix-ui/blocks/hero-centered";
import { HeroProduct } from "@/registry/fenix-ui/blocks/hero-product";
import { HeroShader } from "@/registry/fenix-ui/blocks/hero-shader";
import { HeroSplit } from "@/registry/fenix-ui/blocks/hero-split";
import { HeroVideo } from "@/registry/fenix-ui/blocks/hero-video";
import { HeroWaitlist } from "@/registry/fenix-ui/blocks/hero-waitlist";
import { LandingNavbar } from "@/registry/fenix-ui/blocks/landing-navbar";
import { LogoCloud } from "@/registry/fenix-ui/blocks/logo-cloud";
import { PageHeader } from "@/registry/fenix-ui/blocks/page-header";
import { TrustStrip } from "@/registry/fenix-ui/blocks/trust-strip";
import { BlockFrame } from "@/components/showcase/blocks-frame";

export function BlocksOpening() {
  const [announcement, setAnnouncement] = useState(0);
  const [waitlist, setWaitlist] = useState(0);

  return (
    <div>
      <BlockFrame name="announcement-bar" title="Announcement bar" onReset={() => setAnnouncement((value) => value + 1)}>
        <AnnouncementBar key={announcement} storageKey={null} />
      </BlockFrame>
      <BlockFrame name="landing-navbar" title="Landing navbar">
        <div className="relative bg-[radial-gradient(60%_120%_at_50%_0%,color-mix(in_oklch,var(--fenix-blue-9)_18%,transparent),transparent)] pb-24">
          <LandingNavbar position="relative" />
          <p className="mx-auto mt-10 max-w-content px-[var(--fenix-gutter)] text-footnote text-muted-foreground">Hover Product and Resources for the mega menu. On phones the menu opens from the bottom.</p>
        </div>
      </BlockFrame>
      <BlockFrame name="hero-centered" title="Centered hero">
        <HeroCentered proof={{ rating: "4.8 out of 5", text: "sample rating, shown only when you pass one", initials: ["EC", "LM", "AS", "FB", "CT"] }} />
      </BlockFrame>
      <BlockFrame name="hero-split" title="Split hero">
        <HeroSplit />
      </BlockFrame>
      <BlockFrame name="hero-video" title="Hero with video">
        <HeroVideo />
      </BlockFrame>
      <BlockFrame name="hero-shader" title="Hero with shader">
        <HeroShader />
      </BlockFrame>
      <BlockFrame name="hero-waitlist" title="Hero with waitlist" onReset={() => setWaitlist((value) => value + 1)}>
        <HeroWaitlist key={waitlist} />
      </BlockFrame>
      <BlockFrame name="hero-product" title="Hero with 3D product">
        <HeroProduct />
      </BlockFrame>
      <BlockFrame name="logo-cloud" title="Logo cloud · marquee and grid">
        <LogoCloud title="Your customers here" />
        <LogoCloud variant="grid" title="Or as a grid" className="pt-0" />
      </BlockFrame>
      <BlockFrame name="page-header" title="Inner page header">
        <PageHeader />
      </BlockFrame>
      <BlockFrame name="trust-strip" title="Trust strip">
        <TrustStrip ratings={[{ source: "Your review site", score: "4.8", reviews: "sample rating" }]} badges={["Your certification", "Your guarantee"]} />
      </BlockFrame>
    </div>
  );
}
