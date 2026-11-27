import type { Metadata } from "next";
import type { ReactNode } from "react";
import { WorkspaceShell } from "@/registry/fenix-ui/templates/workspace/workspace-shell";

export const metadata: Metadata = {
  title: { default: "Fenix Studio", template: "%s · Fenix Studio" },
  description: "Area di lavoro del team.",
};

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return <WorkspaceShell base="/workspace">{children}</WorkspaceShell>;
}
