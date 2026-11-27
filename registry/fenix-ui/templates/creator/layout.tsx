import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CreatorShell } from "@/registry/fenix-ui/templates/creator/creator-shell";

export const metadata: Metadata = {
  title: { default: "Fenix", template: "%s · Fenix" },
  description: "Foto, storie, podcast e video dalle persone che segui.",
};

export default function CreatorLayout({ children }: { children: ReactNode }) {
  return <CreatorShell base="/creator">{children}</CreatorShell>;
}
