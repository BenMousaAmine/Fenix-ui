import type { Metadata } from "next";
import { PreviewBar } from "@/components/showcase/preview-bar";
import { ArticlePage } from "@/registry/fenix-ui/blocks/article-page";
import { Footer } from "@/registry/fenix-ui/blocks/footer";
import { LandingNavbar } from "@/registry/fenix-ui/blocks/landing-navbar";

export const metadata: Metadata = {
  title: "Article · Fenix UI",
};

export default function Page() {
  return (
    <>
      <LandingNavbar />
      <main>
        <ArticlePage />
      </main>
      <Footer />
      <PreviewBar />
    </>
  );
}
