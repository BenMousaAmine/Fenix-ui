import type { Metadata } from "next";
import type { ReactNode } from "react";
import { StartupShell } from "@/registry/fenix-ui/templates/startup/startup-shell";

export const metadata: Metadata = {
  title: { default: "Orbita", template: "%s · Orbita" },
  description: "Il gestionale per team che vendono online.",
};

export default function StartupLayout({ children }: { children: ReactNode }) {
  return <StartupShell base="/startup">{children}</StartupShell>;
}
