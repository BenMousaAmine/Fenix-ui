import type { Metadata } from "next";
import { PreviewBar } from "@/components/showcase/preview-bar";
import { HelpCenter } from "@/registry/fenix-ui/blocks/help-center";
import { Footer } from "@/registry/fenix-ui/blocks/footer";
import { LandingNavbar } from "@/registry/fenix-ui/blocks/landing-navbar";

export const metadata: Metadata = {
  title: "Help center · Fenix UI",
};

export default function Page() {
  return (
    <>
      <LandingNavbar />
      <main>
        <HelpCenter />
      </main>
      <Footer />
      <PreviewBar />
    </>
  );
}
