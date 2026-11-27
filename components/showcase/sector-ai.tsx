"use client";

import { useState, type ReactNode } from "react";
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
  { id: "x1", name: "ricerca_web", label: "Ricerca sul web", input: { query: "prezzi CRM 2026", risultati: 10 }, output: "10 risultati trovati", status: "done", duration: 1.2 },
  { id: "x2", name: "leggi_pagina", label: "Lettura della pagina prezzi", input: { url: "https://crm.example/prezzi" }, output: "", status: "running", duration: 0 },
  { id: "x3", name: "invia_email", label: "Invio della email", input: { a: "team@studio.example" }, output: "Permesso negato: serve la conferma dell'utente", status: "error", duration: 0.3 },
];

function PromptDemo() {
  const [sent, setSent] = useState<Array<string>>([]);
  const [model, setModel] = useState("rapido");
  return (
    <div className="flex flex-col gap-4">
      <PromptInput onSubmit={(text, files) => setSent((list) => [`${text}${files.length ? ` · ${files.length} allegati` : ""}`, ...list].slice(0, 3))} model={model} onModelChange={setModel} onVoice={() => document.getElementById("voice-mode")?.scrollIntoView({ behavior: "smooth" })} />
      <ul className="flex flex-col gap-1 text-footnote text-muted-foreground" aria-live="polite">
        {sent.length === 0 ? <li>Prova a scrivere / per vedere i comandi, oppure trascina un file.</li> : sent.map((item, index) => <li key={index}>Inviato: {item}</li>)}
      </ul>
    </div>
  );
}

function ReasoningDemo() {
  const [thinking, setThinking] = useState(false);
  return (
    <div className="flex flex-col gap-4">
      <ReasoningPanel steps={["Leggo la domanda e cerco cosa serve davvero.", "Confronto tre possibili approcci.", "Scelgo il più semplice che risolve il problema."]} seconds={5} thinking={thinking} />
      <Button variant="outline" size="sm" className="w-fit" onClick={() => setThinking((value) => !value)}>
        {thinking ? "Fine del ragionamento" : "Simula un ragionamento"}
      </Button>
    </div>
  );
}

export function SectorAi() {
  const sample = conversations[0]?.messages ?? [];
  return (
    <div>
      <Resettable name="ai-chat" title="Chat AI" render={(key) => <Pad><AiChat key={key} onVoice={() => document.getElementById("voice-mode")?.scrollIntoView({ behavior: "smooth" })} /></Pad>} />
      <BlockFrame name="prompt-input" title="Campo prompt">
        <Pad width="max-w-2xl">
          <PromptDemo />
        </Pad>
      </BlockFrame>
      <BlockFrame name="chat-message" title="Messaggio della chat">
        <Pad width="max-w-3xl">
          <div className="flex flex-col gap-8">
            {sample.map((message) => (
              <ChatMessage key={message.id} message={message} onRegenerate={() => undefined} />
            ))}
          </div>
        </Pad>
      </BlockFrame>
      <BlockFrame name="reasoning-panel" title="Ragionamento">
        <Pad width="max-w-2xl">
          <ReasoningDemo />
        </Pad>
      </BlockFrame>
      <BlockFrame name="tool-call-card" title="Chiamata a uno strumento">
        <Pad width="max-w-2xl">
          <div className="flex flex-col gap-2">
            {toolStates.map((call) => (
              <ToolCallCard key={call.id} call={call} />
            ))}
          </div>
        </Pad>
      </BlockFrame>
      <BlockFrame name="sources-list" title="Fonti">
        <Pad width="max-w-2xl">
          <SourcesList sources={[...marketSources, { id: 4, title: "Abitudini di acquisto degli italiani", domain: "statistiche.example", url: "https://statistiche.example", snippet: "" }]} />
        </Pad>
      </BlockFrame>
      <BlockFrame name="model-picker" title="Scelta del modello">
        <Pad width="max-w-2xl">
          <ModelPickerDemo />
        </Pad>
      </BlockFrame>
      <div id="voice-mode" className="scroll-mt-16" />
      <Resettable name="voice-mode" title="Modalità voce" render={(key) => <Pad width="max-w-xl"><VoiceMode key={key} /></Pad>} />
      <Resettable name="image-generator" title="Generatore di immagini" render={(key) => <Pad><ImageGenerator key={key} /></Pad>} />
      <Resettable name="agent-run" title="Agente al lavoro" render={(key) => <Pad><AgentRun key={key} /></Pad>} />
      <Resettable name="artifact-workspace" title="Chat con anteprima" render={(key) => <Pad><ArtifactWorkspace key={key} /></Pad>} />
    </div>
  );
}

function ModelPickerDemo() {
  const [model, setModel] = useState("pro");
  return <ModelPicker value={model} onValueChange={setModel} />;
}
