"use client";

import { useState } from "react";
import { Bot, FileSearch, LineChart, Mail } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { AgentRun } from "@/registry/fenix-ui/blocks/agent-run";

const presets: ReadonlyArray<{ id: string; title: string; goal: string; icon: LucideIcon }> = [
  { id: "crm", title: "Compare vendors", goal: "Compare 5 CRMs for a 12-person sales team and recommend the best one", icon: LineChart },
  { id: "inbox", title: "Sort my inbox", goal: "Read unread emails, group them by urgency and draft the replies", icon: Mail },
  { id: "research", title: "Market research", goal: "Find the direct competitors in the insulated water bottle market in the United States", icon: FileSearch },
];

export default function AssistantAgents() {
  const [preset, setPreset] = useState("crm");
  const current = presets.find((item) => item.id === preset) ?? presets[0];
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-6 md:px-8 md:py-10">
      <div>
        <h1 className="flex items-center gap-2 text-title-lg">
          <Bot className="size-6 text-primary" aria-hidden="true" />
          Agents
        </h1>
        <p className="text-body text-muted-foreground">Give it a goal. The agent does the research and shows you every step.</p>
      </div>
      <div role="radiogroup" aria-label="Goal" className="grid gap-2 sm:grid-cols-3">
        {presets.map((item) => (
          <button key={item.id} type="button" role="radio" aria-checked={preset === item.id} onClick={() => setPreset(item.id)} className={cn("flex items-start gap-3 rounded-2xl border p-3 text-left outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50", preset === item.id ? "border-primary bg-fenix-blue-3/30" : "border-border hover:bg-accent/40")}>
            <item.icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="flex flex-col">
              <span className="text-body-sm font-medium">{item.title}</span>
              <span className="line-clamp-2 text-caption text-muted-foreground">{item.goal}</span>
            </span>
          </button>
        ))}
      </div>
      <AgentRun key={current?.id} goal={current?.goal} />
    </div>
  );
}
