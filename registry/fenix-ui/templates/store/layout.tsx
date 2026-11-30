import type { Metadata } from "next";
import type { ReactNode } from "react";
import { StoreShell } from "@/registry/fenix-ui/templates/store/store-shell";

export const metadata: Metadata = {
  title: { default: "Atelier", template: "%s · Atelier" },
  description: "A store for clothing and goods made to last.",
};

export default function StoreLayout({ children }: { children: ReactNode }) {
  return <StoreShell base="/store">{children}</StoreShell>;
}
