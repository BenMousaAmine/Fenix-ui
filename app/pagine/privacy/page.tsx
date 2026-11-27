import type { Metadata } from "next";
import { BackToBlocks } from "@/components/showcase/blocks-frame";
import { LegalPage } from "@/registry/fenix-ui/blocks/legal-page";
import { Footer } from "@/registry/fenix-ui/blocks/footer";
import { LandingNavbar } from "@/registry/fenix-ui/blocks/landing-navbar";

export const metadata: Metadata = {
  title: "Privacy · Fenix UI",
};

export default function Page() {
  return (
    <>
      <LandingNavbar />
      <main>
        <LegalPage />
      </main>
      <Footer />
      <BackToBlocks />
    </>
  );
}
