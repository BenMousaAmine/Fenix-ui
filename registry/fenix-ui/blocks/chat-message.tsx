"use client";

import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Check, Copy, FileText, RefreshCw, Sparkles, ThumbsDown, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Message } from "@/registry/fenix-ui/blocks/ai-demo-data";
import { MessageContent } from "@/registry/fenix-ui/blocks/message-content";
import { ReasoningPanel } from "@/registry/fenix-ui/blocks/reasoning-panel";
import { SourcesList } from "@/registry/fenix-ui/blocks/sources-list";
import { ToolCallCard } from "@/registry/fenix-ui/blocks/tool-call-card";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/fenix-ui/ui/tooltip";

type ChatMessageProps = {
  message: Message;
  streaming?: boolean;
  thinking?: boolean;
  busy?: boolean;
  onRegenerate?: () => void;
  className?: string;
};

function Action({ label, onClick, pressed, children }: { label: string; onClick: () => void; pressed?: boolean; children: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<button type="button" />}
        aria-label={label}
        aria-pressed={pressed}
        onClick={onClick}
        className="flex size-8 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:text-primary [&_svg]:size-4"
      >
        {children}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

function ChatMessage({ message, streaming = false, thinking = false, busy = false, onRegenerate, className }: ChatMessageProps) {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<"up" | "down" | null>(null);

  if (message.role === "user") {
    return (
      <motion.div data-slot="chat-message" data-role="user" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={spring.snappy} className={cn("flex flex-col items-end gap-2", className)}>
        {message.attachments && message.attachments.length > 0 && (
          <ul className="flex flex-wrap justify-end gap-2">
            {message.attachments.map((name) => (
              <li key={name} className="flex items-center gap-2 rounded-xl border border-border bg-card px-2.5 py-1.5 text-footnote">
                <FileText className="size-4 text-muted-foreground" aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
        )}
        <p className="max-w-[85%] whitespace-pre-wrap rounded-3xl rounded-br-lg bg-fenix-blue-3 px-4 py-2.5 text-body text-fenix-blue-12">{message.text}</p>
      </motion.div>
    );
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const done = !streaming && !thinking && !busy;

  return (
    <div data-slot="chat-message" data-role="assistant" className={cn("flex gap-3", className)}>
      <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-fenix-blue-9 to-[oklch(0.6_0.2_300)] text-white">
        <Sparkles className={cn("size-4", (thinking || streaming || busy) && "motion-safe:animate-pulse")} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-3 pt-1">
        {message.reasoning && message.reasoning.length > 0 && <ReasoningPanel steps={message.reasoning} seconds={message.thinkingSeconds} thinking={thinking} />}
        {message.tools && message.tools.length > 0 && (
          <div className="flex flex-col gap-2">
            {message.tools.map((call) => (
              <ToolCallCard key={call.id} call={call} />
            ))}
          </div>
        )}
        {(message.text || streaming) && <MessageContent text={message.text} sources={message.sources} streaming={streaming} />}
        {done && message.sources && message.sources.length > 0 && <SourcesList sources={message.sources} />}
        {done && message.text && (
          <div className="-ml-1.5 flex items-center gap-0.5">
            <Action label={copied ? "Copiato" : "Copia"} onClick={() => void copy()}>
              {copied ? <Check /> : <Copy />}
            </Action>
            {onRegenerate && (
              <Action label="Rigenera" onClick={onRegenerate}>
                <RefreshCw />
              </Action>
            )}
            <Action label="Risposta utile" pressed={feedback === "up"} onClick={() => setFeedback(feedback === "up" ? null : "up")}>
              <ThumbsUp className={cn(feedback === "up" && "fill-current")} />
            </Action>
            <Action label="Risposta da migliorare" pressed={feedback === "down"} onClick={() => setFeedback(feedback === "down" ? null : "down")}>
              <ThumbsDown className={cn(feedback === "down" && "fill-current")} />
            </Action>
          </div>
        )}
      </div>
    </div>
  );
}

export { ChatMessage };
