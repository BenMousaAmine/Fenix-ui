import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BankShell } from "@/registry/fenix-ui/templates/bank/bank-shell";

export const metadata: Metadata = {
  title: { default: "Fenix Bank", template: "%s · Fenix Bank" },
  description: "Your account, cards and investments in one place.",
};

export default function BankLayout({ children }: { children: ReactNode }) {
  return <BankShell base="/bank">{children}</BankShell>;
}
