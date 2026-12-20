"use client";

import { useState, type ReactNode } from "react";
import { demoAction } from "@/components/showcase/demo-action";
import { AgentRun } from "@/registry/fenix-ui/blocks/agent-run";
import { AiChat } from "@/registry/fenix-ui/blocks/ai-chat";
import { conversations, marketSources, type ToolCall } from "@/registry/fenix-ui/blocks/ai-demo-data";
import { ArtifactWorkspace } from "@/registry/fenix-ui/blocks/artifact-workspace";
import { ChatMessage } from "@/registry/fenix-ui/blocks/chat-message";
import { ImageGenerator } from "@/registry/fenix-ui/blocks/image-generator";
import { ModelPicker } from "@/registry/fenix-ui/blocks/model-picker";
import { PromptInput } from "@/registry/fenix-ui/blocks/prompt-input";
import { ReasoningPanel } from "@/registry/fenix-ui/blocks/reasoning-panel";
import { SourcesList } from "@/registry/fenix-ui/blocks/sources-list";
import { ToolCallCard } from "@/registry/fenix-ui/blocks/tool-call-card";
import { VoiceMode } from "@/registry/fenix-ui/blocks/voice-mode";
import { Button } from "@/registry/fenix-ui/ui/button";
import { BlockFrame } from "@/components/showcase/blocks-frame";

function Pad({ children, width = "max-w-content" }: { children: ReactNode; width?: string }) {
  return <div className={`mx-auto ${width} px-[var(--fenix-gutter)] py-10`}>{children}</div>;
}

function Resettable({ name, title, render }: { name: string; title: string; render: (key: number) => ReactNode }) {
  const [key, setKey] = useState(0);
  return (
    <BlockFrame name={name} title={title} onReset={() => setKey((value) => value + 1)}>
      {render(key)}
    </BlockFrame>
  );
}

const toolStates: ReadonlyArray<ToolCall> = [
  { id: "x1", name: "web_search", label: "Searching the web", input: { query: "CRM pricing 2026", results: 10 }, output: "10 results found", status: "done", duration: 1.2 },
  { id: "x2", name: "read_page", label: "Reading the pricing page", input: { url: "https://crm.example/pricing" }, output: "", status: "running", duration: 0 },
  { id: "x3", name: "send_email", label: "Sending the email", input: { to: "team@studio.example" }, output: "Permission denied: user confirmation required", status: "error", duration: 0.3 },
];

function PromptDemo() {
  const [sent, setSent] = useState<Array<string>>([]);
  const [model, setModel] = useState("fast");
  return (
    <div className="flex flex-col gap-4">
      <PromptInput onSubmit={(text, files) => setSent((list) => [`${text}${files.length ? ` · ${files.length} ${files.length === 1 ? "attachment" : "attachments"}` : ""}`, ...list].slice(0, 3))} model={model} onModelChange={setModel} onVoice={() => document.getElementById("voice-mode")?.scrollIntoView({ behavior: "smooth" })} />
      <ul className="flex flex-col gap-1 text-footnote text-muted-foreground" aria-live="polite">
        {sent.length === 0 ? <li>Type / to see the commands, or drop a file.</li> : sent.map((item, index) => <li key={index}>Sent: {item}</li>)}
      </ul>
    </div>
  );
}

function ReasoningDemo() {
  const [thinking, setThinking] = useState(false);
  return (
    <div className="flex flex-col gap-4">
      <ReasoningPanel steps={["Reading the question and working out what is really needed.", "Comparing three possible approaches.", "Choosing the simplest one that solves the problem."]} seconds={5} thinking={thinking} />
      <Button variant="outline" size="sm" className="w-fit" onClick={() => setThinking((value) => !value)}>
        {thinking ? "Finish reasoning" : "Simulate reasoning"}
      </Button>
    </div>
  );
}

export function SectorAi() {
  const sample = conversations[0]?.messages ?? [];
  return (
    <div>
      <Resettable name="ai-chat" title="AI chat" render={(key) => <Pad><AiChat key={key} onVoice={() => document.getElementById("voice-mode")?.scrollIntoView({ behavior: "smooth" })} /></Pad>} />
      <BlockFrame name="prompt-input" title="Prompt input">
        <Pad width="max-w-2xl">
          <PromptDemo />
        </Pad>
      </BlockFrame>
      <BlockFrame name="chat-message" title="Chat message">
        <Pad width="max-w-3xl">
          <div className="flex flex-col gap-8">
            {sample.map((message) => (
              <ChatMessage key={message.id} message={message} onRegenerate={() => undefined} />
            ))}
          </div>
        </Pad>
      </BlockFrame>
      <BlockFrame name="reasoning-panel" title="Reasoning">
        <Pad width="max-w-2xl">
          <ReasoningDemo />
        </Pad>
      </BlockFrame>
      <BlockFrame name="tool-call-card" title="Tool call">
        <Pad width="max-w-2xl">
          <div className="flex flex-col gap-2">
            {toolStates.map((call) => (
              <ToolCallCard key={call.id} call={call} />
            ))}
          </div>
        </Pad>
      </BlockFrame>
      <BlockFrame name="sources-list" title="Sources">
        <Pad width="max-w-2xl">
          <SourcesList sources={[...marketSources, { id: 4, title: "American shopping habits", domain: "statistics.example", url: "https://statistics.example", snippet: "" }]} />
        </Pad>
      </BlockFrame>
      <BlockFrame name="model-picker" title="Model picker">
        <Pad width="max-w-2xl">
          <ModelPickerDemo />
        </Pad>
      </BlockFrame>
      <div id="voice-mode" className="scroll-mt-16" />
      <Resettable name="voice-mode" title="Voice mode" render={(key) => <Pad width="max-w-xl"><VoiceMode key={key} /></Pad>} />
      <Resettable name="image-generator" title="Image generator" render={(key) => <Pad><ImageGenerator key={key} /></Pad>} />
      <Resettable name="agent-run" title="Agent at work" render={(key) => <Pad><AgentRun key={key} onOpenResult={demoAction("Open the comparison")} /></Pad>} />
      <Resettable name="artifact-workspace" title="Chat with preview" render={(key) => <Pad><ArtifactWorkspace key={key} /></Pad>} />
    </div>
  );
}

function ModelPickerDemo() {
  const [model, setModel] = useState("pro");
  return <ModelPicker value={model} onValueChange={setModel} />;
}
