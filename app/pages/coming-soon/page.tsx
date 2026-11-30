import type { Metadata } from "next";
import { BackToBlocks } from "@/components/showcase/blocks-frame";
import { ComingSoon } from "@/registry/fenix-ui/blocks/coming-soon";

export const metadata: Metadata = {
  title: "Coming soon · Fenix UI",
};

export default function Page() {
  return (
    <main>
      <ComingSoon />
      <BackToBlocks />
    </main>
  );
}
