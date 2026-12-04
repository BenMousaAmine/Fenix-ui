import type { Metadata } from "next";
import { libraryCounts } from "@/components/showcase/docs";
import { Landing } from "@/components/showcase/landing";
import { screens } from "@/components/showcase/screens-meta";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";

export const metadata: Metadata = {
  title: "Fenix UI · Everything your interface needs, in one library",
  description: "Tokens, components, blocks, templates, effects and liquid glass for React, compatible with Tailwind CSS and shadcn. Build by hand or with AI.",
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
