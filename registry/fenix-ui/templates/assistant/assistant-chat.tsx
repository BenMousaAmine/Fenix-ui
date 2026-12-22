"use client";

import { useRouter } from "next/navigation";
import { AiChat } from "@/registry/fenix-ui/blocks/ai-chat";
import { useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

export default function AssistantChat() {
  const router = useRouter();
  const to = useTemplateHref();
  return <AiChat onVoice={() => router.push(to("/voice"))} className="h-[calc(100dvh-4rem-max(0.5rem,env(safe-area-inset-bottom)))] rounded-none border-0 md:h-dvh" />;
}
