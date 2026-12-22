import { VoiceMode } from "@/registry/fenix-ui/blocks/voice-mode";

export default function AssistantVoice() {
  return (
    <div className="mx-auto flex min-h-[calc(100dvh-4rem-max(0.5rem,env(safe-area-inset-bottom)))] w-full max-w-xl flex-col justify-center px-4 py-6 md:min-h-dvh">
      <VoiceMode />
    </div>
  );
}
