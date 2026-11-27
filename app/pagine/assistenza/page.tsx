import type { Metadata } from "next";
import { BackToBlocks } from "@/components/showcase/blocks-frame";
import { HelpCenter } from "@/registry/fenix-ui/blocks/help-center";
import { Footer } from "@/registry/fenix-ui/blocks/footer";
import { LandingNavbar } from "@/registry/fenix-ui/blocks/landing-navbar";

export const metadata: Metadata = {
  title: "Centro assistenza · Fenix UI",
};

export default function Page() {
  return (
    <>
      <LandingNavbar />
      <main>
        <HelpCenter />
      </main>
      <Footer />
      <BackToBlocks />
    </>
  );
}
