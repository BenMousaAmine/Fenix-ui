import type { Metadata } from "next";
import { libraryCounts } from "@/components/showcase/docs";
import { Landing } from "@/components/showcase/landing/landing";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";

export const metadata: Metadata = {
  title: "Fenix UI · Components that look like yours",
  description: "A React library of components, blocks, templates, effects and glass that follow your theme. Works with Tailwind CSS and shadcn, by hand or with Claude Code.",
};

export default function HomePage() {
  const { components, blocks } = libraryCounts();
  return (
    <>
      <SiteHeader current="home" sections={[]} />
      <main>
        <Landing components={components} blocks={blocks} />
      </main>
      <SiteFooter />
    </>
  );
}
