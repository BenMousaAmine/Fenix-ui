import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NegozioShell } from "@/registry/fenix-ui/templates/negozio/negozio-shell";

export const metadata: Metadata = {
  title: { default: "Bottega", template: "%s · Bottega" },
  description: "Negozio di capi e oggetti fatti per durare.",
};

export default function NegozioLayout({ children }: { children: ReactNode }) {
  return <NegozioShell base="/negozio">{children}</NegozioShell>;
}
