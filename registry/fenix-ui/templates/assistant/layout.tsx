import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AssistantShell } from "@/registry/fenix-ui/templates/assistant/assistant-shell";

export const metadata: Metadata = {
  title: { default: "Nova", template: "%s · Nova" },
  description: "The AI assistant for writing, creating images and delegating research.",
};

export default function AssistantLayout({ children }: { children: ReactNode }) {
  return <AssistantShell base="/assistant">{children}</AssistantShell>;
}
