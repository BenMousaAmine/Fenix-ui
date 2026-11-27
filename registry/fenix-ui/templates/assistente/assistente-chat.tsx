"use client";

import { useRouter } from "next/navigation";
import { AiChat } from "@/registry/fenix-ui/blocks/ai-chat";
import { useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

export default function AssistenteChat() {
  const router = useRouter();
  const to = useTemplateHref();
  return <AiChat onVoice={() => router.push(to("/voce"))} className="h-[calc(100dvh-4.5rem)] rounded-none border-0 md:h-dvh" />;
}
