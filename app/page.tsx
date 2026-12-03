import type { Metadata } from "next";
import { libraryCounts } from "@/components/showcase/docs";
import { Landing } from "@/components/showcase/landing";
import { screens } from "@/components/showcase/screens-meta";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";

export const metadata: Metadata = {
  title: "Fenix UI · A design system that feels like iOS and macOS",
  description: "Tokens, components, blocks, templates, effects and real liquid glass for React, installable with the shadcn CLI.",
};

export default function HomePage() {
  const counts = libraryCounts();
  return (
    <>
      <SiteHeader current="home" sections={[]} />
      <main>
        <Landing counts={{ ...counts, screens: screens.length }} />
      </main>
      <SiteFooter />
    </>
  );
}
