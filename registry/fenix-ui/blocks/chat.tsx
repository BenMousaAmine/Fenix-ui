"use client";

import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, FileText, Hash, Paperclip, SendHorizontal, SmilePlus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { hueOf, initials } from "@/registry/fenix-ui/blocks/app-demo-data";
import { useIsMobile } from "@/registry/fenix-ui/hooks/use-mobile";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";

type ChatMessage = { id: string; author: string; text: string; time: string; files?: ReadonlyArray<string>; reactions?: Record<string, number> };

type Channel = { id: string; name: string; unread: number; messages: ReadonlyArray<ChatMessage> };

const me = "Emma Carter";

const demoChannels: ReadonlyArray<Channel> = [
  {
    id: "general",
    name: "general",
    unread: 0,
    messages: [
      { id: "c1", author: "Mark Bennett", text: "Good morning! The November report is in the shared folder.", time: "9:02 AM", reactions: { "🙌": 3 } },
      { id: "c2", author: "Sarah Collins", text: "Great, I'll look at it after the 10 o'clock call.", time: "9:05 AM" },
      { id: "c3", author: me, text: "Thanks Mark. Should we present it to the whole team on Monday?", time: "9:11 AM" },
      { id: "c4", author: "Mark Bennett", text: "Yes, I'll put together three slides with the key points.", time: "9:12 AM", files: ["november-report.pdf"] },
    ],
  },
  {
    id: "sales",
    name: "sales",
    unread: 3,
    messages: [
      { id: "v1", author: "Luke Foster", text: "Lumen wants the inventory module starting in January 🎉", time: "Yesterday", reactions: { "🎉": 4, "🔥": 2 } },
      { id: "v2", author: "Elena Martin", text: "Great. Should I prepare the quote?", time: "Yesterday" },
    ],
  },
  { id: "design", name: "design", unread: 1, messages: [{ id: "d1", author: "Sarah Collins", text: "I uploaded the mockups for the new onboarding.", time: "Mon" }] },
  { id: "support", name: "support", unread: 0, messages: [{ id: "s1", author: "Andrew Cole", text: "Halcyon's ticket is resolved, it was an encoding issue in the CSV.", time: "Mon" }] },
];

const replies = ["Perfect, I'll handle it.", "Great idea!", "Shall we discuss it on the next call?", "Done ✅"];

function Avatar({ name }: { name: string }) {
  return (
    <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full text-caption font-medium text-white" style={{ background: `oklch(0.6 0.15 ${hueOf(name)})` }}>
      {initials(name)}
    </span>
  );
}

function Chat({ channels: initialChannels = demoChannels, className }: { channels?: ReadonlyArray<Channel>; className?: string }) {
  const id = useId();
  const isMobile = useIsMobile();
  const fileInput = useRef<HTMLInputElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [channels, setChannels] = useState(() => initialChannels.map((channel) => ({ ...channel, messages: [...channel.messages] })));
  const [active, setActive] = useState(initialChannels[0]?.id ?? "");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [text, setText] = useState("");
  const [files, setFiles] = useState<Array<string>>([]);
  const [typing, setTyping] = useState<string | null>(null);
  const current = channels.find((channel) => channel.id === active) ?? channels[0];

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [current?.messages.length, typing, active]);

  const select = (channelId: string) => {
    setActive(channelId);
    setChannels((list) => list.map((channel) => (channel.id === channelId ? { ...channel, unread: 0 } : channel)));
    if (isMobile) setMobileOpen(true);
  };

  const push = (channelId: string, message: ChatMessage) => setChannels((list) => list.map((channel) => (channel.id === channelId ? { ...channel, messages: [...channel.messages, message] } : channel)));

  const send = (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    if (!current || (!text.trim() && files.length === 0)) return;
    const channelId = current.id;
    const time = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    push(channelId, { id: `m${Date.now()}`, author: me, text: text.trim(), time, files: files.length ? files : undefined });
    setText("");
    setFiles([]);
    const responder = current.messages.find((message) => message.author !== me)?.author ?? "Mark Bennett";
    window.setTimeout(() => setTyping(responder), 600);
    window.setTimeout(() => {
      setTyping(null);
      push(channelId, { id: `r${Date.now()}`, author: responder, text: replies[Math.floor(Date.now() / 1000) % replies.length] ?? "Ok!", time });
    }, 2200);
  };

  const onKey = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      send();
    }
  };

  const react = (messageId: string, emoji: string) =>
    setChannels((list) => list.map((channel) => ({ ...channel, messages: channel.messages.map((message) => (message.id === messageId ? { ...message, reactions: { ...message.reactions, [emoji]: (message.reactions?.[emoji] ?? 0) + 1 } } : message)) })));

  const sidebar = (
    <nav aria-label="Channels" className="flex h-full flex-col gap-1 overflow-y-auto border-r border-border p-3 max-md:border-r-0">
      <p className="px-2 pb-1 text-caption font-medium uppercase tracking-wider text-muted-foreground">Channels</p>
      {channels.map((channel) => (
        <button
          key={channel.id}
          type="button"
          aria-current={channel.id === active ? "page" : undefined}
          onClick={() => select(channel.id)}
          className={cn("flex items-center gap-2 rounded-lg px-2 py-1.5 text-left text-body-sm outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50", channel.id === active ? "bg-accent font-medium" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground")}
        >
          <Hash className="size-4" aria-hidden="true" />
          <span className={cn("flex-1 truncate", channel.unread > 0 && "font-semibold text-foreground")}>{channel.name}</span>
          {channel.unread > 0 && <span className="rounded-full bg-primary px-1.5 text-caption font-medium text-primary-foreground">{channel.unread}</span>}
        </button>
      ))}
    </nav>
  );

  const conversation = current && (
    <section aria-label={`Channel ${current.name}`} className="flex h-full min-h-0 min-w-0 flex-col">
      <header className="flex items-center gap-2 border-b border-border px-4 py-3">
        {isMobile && (
          <Button variant="ghost" size="icon-sm" aria-label="Back to channels" onClick={() => setMobileOpen(false)}>
            <ArrowLeft />
          </Button>
        )}
        <Hash className="size-4 text-muted-foreground" aria-hidden="true" />
        <h2 className="text-body font-medium">{current.name}</h2>
      </header>
      <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <ol className="flex flex-col gap-4" aria-live="polite">
          {current.messages.map((message, index) => {
            const previous = current.messages[index - 1];
            const grouped = previous?.author === message.author;
            const mine = message.author === me;
            return (
              <motion.li key={message.id} initial={mine ? { opacity: 0, y: 12, scale: 0.98 } : false} animate={{ opacity: 1, y: 0, scale: 1 }} transition={spring.snappy} className={cn("group/message flex gap-3", grouped && "-mt-3")}>
                {grouped ? <span className="w-9 shrink-0" /> : <Avatar name={message.author} />}
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  {!grouped && (
                    <span className="flex items-baseline gap-2 text-body-sm">
                      <span className="font-medium">{message.author}</span>
                      <time className="text-caption text-muted-foreground">{message.time}</time>
                    </span>
                  )}
                  {message.text && <p className="whitespace-pre-wrap text-body-sm">{message.text}</p>}
                  {message.files?.map((file) => (
                    <a key={file} href="#" className="inline-flex w-fit items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-body-sm transition-colors hover:bg-accent">
                      <FileText className="size-4 text-primary" aria-hidden="true" />
                      {file}
                    </a>
                  ))}
                  <div className="flex flex-wrap items-center gap-1">
                    {Object.entries(message.reactions ?? {}).map(([emoji, count]) => (
                      <button key={emoji} type="button" onClick={() => react(message.id, emoji)} aria-label={`${emoji} ${count}, add your reaction`} className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5 text-caption transition-colors hover:border-primary">
                        {emoji} <span className="tabular-nums">{count}</span>
                      </button>
                    ))}
                    <button type="button" onClick={() => react(message.id, "👍")} aria-label="Add 👍" className="inline-flex size-6 items-center justify-center rounded-full text-muted-foreground opacity-0 transition-opacity hover:bg-accent focus-visible:opacity-100 group-hover/message:opacity-100">
                      <SmilePlus className="size-3.5" />
                    </button>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
        <AnimatePresence>
          {typing && (
            <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 flex items-center gap-2 text-caption text-muted-foreground" role="status">
              <span className="flex gap-0.5" aria-hidden="true">
                {[0, 1, 2].map((dot) => (
                  <motion.span key={dot} className="size-1.5 rounded-full bg-muted-foreground" animate={{ y: [0, -3, 0] }} transition={{ duration: 0.8, repeat: Infinity, delay: dot * 0.15 }} />
                ))}
              </span>
              {typing} is typing…
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <form onSubmit={send} className="border-t border-border p-3">
        <div className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-2 focus-within:ring-3 focus-within:ring-ring/50">
          {files.length > 0 && (
            <ul className="flex flex-wrap gap-2 px-1 pt-1">
              {files.map((file) => (
                <li key={file} className="inline-flex items-center gap-1.5 rounded-lg bg-muted py-1 pl-2 pr-1 text-caption">
                  <FileText className="size-3.5" aria-hidden="true" />
                  {file}
                  <button type="button" aria-label={`Remove ${file}`} onClick={() => setFiles((list) => list.filter((item) => item !== file))} className="flex size-5 items-center justify-center rounded hover:bg-background">
                    <X className="size-3" />
                  </button>
                </li>
              ))}
            </ul>
          )}
          <label htmlFor={`${id}-text`} className="sr-only">
            Message for {current.name}
          </label>
          <textarea
            id={`${id}-text`}
            value={text}
            rows={1}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={onKey}
            placeholder={`Message #${current.name}`}
            className="max-h-40 min-h-9 resize-none bg-transparent px-2 py-1.5 text-body-sm pointer-coarse:text-body/5 outline-none [field-sizing:content] placeholder:text-muted-foreground"
          />
          <div className="flex items-center gap-1">
            <input
              ref={fileInput}
              type="file"
              multiple
              className="sr-only"
              aria-label="Attach files"
              onChange={(event: ChangeEvent<HTMLInputElement>) => {
                const names = Array.from(event.target.files ?? []).map((file) => file.name);
                setFiles((list) => Array.from(new Set([...list, ...names])));
                event.target.value = "";
              }}
            />
            <Button type="button" variant="ghost" size="icon-sm" aria-label="Attach files" onClick={() => fileInput.current?.click()}>
              <Paperclip />
            </Button>
            <span className="ml-auto hidden text-caption text-muted-foreground sm:inline">Enter to send, Shift+Enter for a new line</span>
            <Button type="submit" size="icon-sm" aria-label="Send" disabled={!text.trim() && files.length === 0}>
              <SendHorizontal />
            </Button>
          </div>
        </div>
      </form>
    </section>
  );

  return (
    <div data-slot="chat" className={cn("h-[calc(100svh-3.5rem)] min-h-[32rem] overflow-hidden md:grid md:grid-cols-[14rem_1fr]", className)}>
      {isMobile ? (mobileOpen ? conversation : sidebar) : (
        <>
          {sidebar}
          {conversation}
        </>
      )}
    </div>
  );
}

export { Chat };
