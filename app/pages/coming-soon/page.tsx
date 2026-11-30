import type { Metadata } from "next";
import { PreviewBar } from "@/components/showcase/preview-bar";
import { ComingSoon } from "@/registry/fenix-ui/blocks/coming-soon";

export const metadata: Metadata = {
  title: "Coming soon · Fenix UI",
};

export default function Page() {
  return (
    <main>
      <ComingSoon />
      <PreviewBar />
    </main>
  );
}
