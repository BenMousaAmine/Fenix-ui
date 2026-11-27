import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BancaShell } from "@/registry/fenix-ui/templates/banca/banca-shell";

export const metadata: Metadata = {
  title: { default: "Conto Fenix", template: "%s · Conto Fenix" },
  description: "Il tuo conto, le carte e gli investimenti in un posto solo.",
};

export default function BancaLayout({ children }: { children: ReactNode }) {
  return <BancaShell base="/banca">{children}</BancaShell>;
}
