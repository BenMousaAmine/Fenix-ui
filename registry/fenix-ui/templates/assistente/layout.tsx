import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AssistenteShell } from "@/registry/fenix-ui/templates/assistente/assistente-shell";

export const metadata: Metadata = {
  title: { default: "Nova", template: "%s · Nova" },
  description: "L'assistente AI per scrivere, creare immagini e delegare ricerche.",
};

export default function AssistenteLayout({ children }: { children: ReactNode }) {
  return <AssistenteShell base="/assistente">{children}</AssistenteShell>;
}
