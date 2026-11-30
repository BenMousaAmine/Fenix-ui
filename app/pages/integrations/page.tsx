import type { Metadata } from "next";
import { BackToBlocks } from "@/components/showcase/blocks-frame";
import { IntegrationsDirectory } from "@/registry/fenix-ui/blocks/integrations-directory";
import { Footer } from "@/registry/fenix-ui/blocks/footer";
import { LandingNavbar } from "@/registry/fenix-ui/blocks/landing-navbar";

export const metadata: Metadata = {
  title: "Integrations · Fenix UI",
};

export default function Page() {
  return (
    <>
      <LandingNavbar />
      <main>
        <IntegrationsDirectory />
      </main>
      <Footer />
      <BackToBlocks />
    </>
  );
}
