"use client";

import { VoiceMode } from "@/registry/fenix-ui/blocks/voice-mode";

export default function AssistenteVoce() {
  return (
    <div className="mx-auto flex min-h-[calc(100dvh-4.5rem)] w-full max-w-xl flex-col justify-center px-4 py-6 md:min-h-dvh">
      <VoiceMode />
    </div>
  );
}
