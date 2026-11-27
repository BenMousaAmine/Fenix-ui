"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { ArrowDown, BarChart3, Code2, Mail, Menu, MessageSquare, Plane, SquarePen } from "lucide-react";
import { cn } from "@/lib/utils";
import { conversations as demo, replyFor, suggestions, type Conversation, type Message, type ToolCall } from "@/registry/fenix-ui/blocks/ai-demo-data";
import { ChatMessage } from "@/registry/fenix-ui/blocks/chat-message";
import { PromptInput } from "@/registry/fenix-ui/blocks/prompt-input";
import { useTextStream } from "@/registry/fenix-ui/hooks/use-text-stream";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/registry/fenix-ui/ui/drawer";

type Thread = { id: string; title: string; group: Conversation["group"]; messages: Array<Message> };

type Pending = { threadId: string; messageId: string; phase: "thinking" | "tools" | "writing" };

const icons: Record<(typeof suggestions)[number]["icon"], LucideIcon> = { code: Code2, plane: Plane, mail: Mail, chart: BarChart3 };

type AiChatProps = {
  conversations?: ReadonlyArray<Conversation>;
  defaultConversation?: string | null;
  userName?: string;
  onVoice?: () => void;
  className?: string;
};

function ThreadList({ threads, active, onSelect, onNew }: { threads: ReadonlyArray<Thread>; active: string | null; onSelect: (id: string) => void; onNew: () => void }) {
  const groups = ["Oggi", "Ieri", "Ultimi 7 giorni", "Questo mese"] as const;
  return (
    <div className="flex h-full flex-col gap-3 p-3">
      <Button variant="outline" className="justify-start" onClick={onNew}>
        <SquarePen />
        Nuova chat
      </Button>
      <nav aria-label="Conversazioni" className="-mx-1 flex flex-1 flex-col gap-4 overflow-y-auto px-1">
        {groups.map((group) => {
          const items = threads.filter((thread) => thread.group === group);
          if (items.length === 0) return null;
          return (
            <div key={group} className="flex flex-col gap-0.5">
              <p className="px-2 pb-1 text-caption font-medium text-muted-foreground">{group}</p>
              {items.map((thread) => (
                <button key={thread.id} type="button" aria-current={thread.id === active ? "page" : undefined} onClick={() => onSelect(thread.id)} className="flex items-center gap-2 truncate rounded-lg px-2 py-1.5 text-left text-body-sm text-muted-foreground outline-none transition-colors hover:bg-accent/60 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:bg-accent aria-[current=page]:text-foreground">
                  <MessageSquare className="size-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{thread.title}</span>
                </button>
              ))}
            </div>
          );
        })}
      </nav>
    </div>
  );
}

function AiChat({ conversations = demo, defaultConversation = null, userName = "Giulia", onVoice, className }: AiChatProps) {
  const [threads, setThreads] = useState<Array<Thread>>(() => conversations.map((item) => ({ ...item, messages: [...item.messages] })));
  const [active, setActive] = useState<string | null>(defaultConversation);
  const [model, setModel] = useState("pro");
  const [pending, setPending] = useState<Pending | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [atBottom, setAtBottom] = useState(true);
  const scroller = useRef<HTMLDivElement>(null);
  const timers = useRef<Array<number>>([]);
  const stream = useTextStream();
  const base = useId();
  const sequence = useRef(0);
  const nextId = (prefix: string) => `${prefix}${base}${(sequence.current += 1)}`;

  const thread = threads.find((item) => item.id === active) ?? null;

  const later = (ms: number, run: () => void) => {
    timers.current.push(window.setTimeout(run, ms));
  };
  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const patch = (threadId: string, messageId: string, change: (message: Message) => Message) =>
    setThreads((current) => current.map((item) => (item.id === threadId ? { ...item, messages: item.messages.map((message) => (message.id === messageId ? change(message) : message)) } : item)));

  useEffect(() => {
    const node = scroller.current;
    if (node && atBottom) node.scrollTop = node.scrollHeight;
  }, [thread?.messages.length, stream.text, pending?.phase, atBottom]);

  const run = (threadId: string, prompt: string) => {
    const turn = replyFor(prompt);
    const messageId = nextId("a");
    setThreads((current) => current.map((item) => (item.id === threadId ? { ...item, messages: [...item.messages, { id: messageId, role: "assistant", text: "", reasoning: turn.reasoning, thinkingSeconds: turn.thinkingSeconds, tools: [], sources: turn.sources }] } : item)));
    setPending({ threadId, messageId, phase: "thinking" });
    setAtBottom(true);
    const thinkMs = Math.min(2600, turn.thinkingSeconds * 550);
    let at = thinkMs;
    const tools = turn.tools ?? [];
    if (tools.length) later(thinkMs, () => setPending({ threadId, messageId, phase: "tools" }));
    tools.forEach((tool) => {
      later(at, () => patch(threadId, messageId, (message) => ({ ...message, tools: [...(message.tools ?? []), { ...tool, status: "running" }] })));
      at += tool.duration * 600;
      later(at, () => patch(threadId, messageId, (message) => ({ ...message, tools: (message.tools ?? []).map((item) => (item.id === tool.id ? { ...item, status: "done" } : item)) })));
    });
    later(at + 150, () => {
      setPending({ threadId, messageId, phase: "writing" });
      stream.start(turn.text, {
        onDone: (text) => {
          patch(threadId, messageId, (message) => ({ ...message, text }));
          setPending(null);
        },
      });
    });
  };

  const send = (text: string, attachments: ReadonlyArray<string>) => {
    let threadId = active;
    const user: Message = { id: nextId("u"), role: "user", text, attachments: attachments.length ? attachments : undefined };
    if (!threadId) {
      threadId = nextId("t");
      const created: Thread = { id: threadId, title: text.replace(/^\/\S+\s*/, "").slice(0, 42) || "Nuova chat", group: "Oggi", messages: [user] };
      setThreads((current) => [created, ...current]);
      setActive(threadId);
    } else {
      const id = threadId;
      setThreads((current) => current.map((item) => (item.id === id ? { ...item, messages: [...item.messages, user] } : item)));
    }
    run(threadId, text);
  };

  const stop = () => {
    if (!pending) return;
    clearTimers();
    if (pending.phase === "writing") {
      stream.stop();
      return;
    }
    patch(pending.threadId, pending.messageId, (message) => ({ ...message, text: "Risposta interrotta.", tools: (message.tools ?? []).map((tool): ToolCall => (tool.status === "running" ? { ...tool, status: "error", output: "Interrotto" } : tool)) }));
    setPending(null);
  };

  const regenerate = () => {
    if (!thread || pending) return;
    const lastUser = [...thread.messages].reverse().find((message) => message.role === "user");
    if (!lastUser) return;
    const id = thread.id;
    setThreads((current) => current.map((item) => (item.id === id ? { ...item, messages: item.messages[item.messages.length - 1]?.role === "assistant" ? item.messages.slice(0, -1) : item.messages } : item)));
    run(id, lastUser.text);
  };

  const select = (id: string | null) => {
    if (pending) stop();
    setActive(id);
    setDrawer(false);
    setAtBottom(true);
  };

  const list = <ThreadList threads={threads} active={active} onSelect={select} onNew={() => select(null)} />;
  const lastAssistant = thread ? [...thread.messages].reverse().find((message) => message.role === "assistant")?.id : undefined;

  let body: ReactNode;
  if (!thread || thread.messages.length === 0) {
    body = (
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-8 px-4 py-10">
        <motion.h2 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={spring.smooth} className="text-center text-title-lg text-balance">
          Ciao {userName}, come posso aiutarti?
        </motion.h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {suggestions.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <motion.li key={item.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring.smooth, delay: 0.05 * index }}>
                <button type="button" onClick={() => send(item.prompt, [])} className="flex h-full w-full flex-col gap-1 rounded-2xl border border-border bg-card p-4 text-left outline-none transition-colors hover:bg-accent/50 focus-visible:ring-3 focus-visible:ring-ring/50">
                  <Icon className="size-4 text-primary" aria-hidden="true" />
                  <span className="text-body-sm font-medium">{item.title}</span>
                  <span className="line-clamp-2 text-footnote text-muted-foreground">{item.prompt}</span>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    );
  } else {
    body = (
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-6">
        {thread.messages.map((message) => {
          const live = pending?.messageId === message.id;
          const shown = live && pending?.phase === "writing" ? { ...message, text: stream.text } : message;
          return <ChatMessage key={message.id} message={shown} thinking={live && pending?.phase === "thinking"} streaming={live && pending?.phase === "writing"} busy={live} onRegenerate={message.id === lastAssistant && !pending ? regenerate : undefined} />;
        })}
      </div>
    );
  }

  return (
    <section data-slot="ai-chat" aria-label="Assistente AI" className={cn("grid h-[min(46rem,85vh)] overflow-hidden rounded-3xl border border-border bg-background md:grid-cols-[16rem_1fr]", className)}>
      <aside className="hidden border-r border-border bg-muted/30 md:block">{list}</aside>
      <div className="relative flex min-h-0 min-w-0 flex-col">
        <header className="flex items-center gap-2 border-b border-border px-3 py-2">
          <Button variant="ghost" size="icon-sm" className="md:hidden" aria-label="Conversazioni" onClick={() => setDrawer(true)}>
            <Menu />
          </Button>
          <h2 className="truncate text-body-sm font-medium">{thread?.title ?? "Nuova chat"}</h2>
          <Button variant="ghost" size="icon-sm" className="ml-auto" aria-label="Nuova chat" onClick={() => select(null)}>
            <SquarePen />
          </Button>
        </header>
        <div
          ref={scroller}
          onScroll={(event) => {
            const node = event.currentTarget;
            setAtBottom(node.scrollHeight - node.scrollTop - node.clientHeight < 48);
          }}
          className="flex min-h-0 flex-1 flex-col overflow-y-auto"
          aria-live="polite"
          aria-busy={pending !== null}
        >
          {body}
        </div>
        <AnimatePresence>
          {!atBottom && (
            <motion.button initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={spring.snappy} type="button" aria-label="Vai all'ultimo messaggio" onClick={() => setAtBottom(true)} data-material="frosted-thick" className="absolute bottom-28 left-1/2 flex size-9 -translate-x-1/2 items-center justify-center rounded-full shadow-md">
              <ArrowDown className="size-4" />
            </motion.button>
          )}
        </AnimatePresence>
        <div className="mx-auto w-full max-w-3xl px-3 pb-3">
          <PromptInput onSubmit={send} onStop={stop} onVoice={onVoice} generating={pending !== null} model={model} onModelChange={setModel} />
          <p className="mt-2 text-center text-caption text-muted-foreground">Le risposte possono contenere errori. Controlla le informazioni importanti.</p>
        </div>
      </div>
      <Drawer open={drawer} onOpenChange={setDrawer} swipeDirection="left">
        <DrawerContent>
          <DrawerHeader className="sr-only">
            <DrawerTitle>Conversazioni</DrawerTitle>
            <DrawerDescription>Scegli una conversazione</DrawerDescription>
          </DrawerHeader>
          {list}
        </DrawerContent>
      </Drawer>
    </section>
  );
}

export { AiChat };
