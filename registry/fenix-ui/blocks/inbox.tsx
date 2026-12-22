"use client";

import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Archive, ArrowLeft, Inbox as InboxIcon, Paperclip, Reply, Search, Send, Star, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { hueOf, initials } from "@/registry/fenix-ui/blocks/app-demo-data";
import { useIsMobile } from "@/registry/fenix-ui/hooks/use-mobile";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/registry/fenix-ui/ui/empty";
import { Kbd } from "@/registry/fenix-ui/ui/kbd";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/registry/fenix-ui/ui/resizable";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Textarea } from "@/registry/fenix-ui/ui/textarea";
import { toast } from "@/registry/fenix-ui/ui/toast";

type Message = { id: string; from: string; email: string; subject: string; preview: string; body: ReadonlyArray<string>; time: string; unread: boolean; starred: boolean; attachment?: string; label?: string };

const demoMessages: ReadonlyArray<Message> = [
  { id: "m1", from: "Laura Fisher", email: "laura@lumen.example", subject: "2027 contract renewal", preview: "Hi Emma, we've reviewed the proposal and would like to add the inventory module…", body: ["Hi Emma,", "We've reviewed the renewal proposal and we're happy with the Business plan. We'd like to add the inventory module starting in January, for the two new stores.", "Could you send us an updated quote by Friday?", "Thanks, Laura"], time: "9:42 AM", unread: true, starred: true, attachment: "proposal-2027.pdf", label: "Customers" },
  { id: "m2", from: "Mark Bennett", email: "mark@fenix.example", subject: "November report is ready", preview: "I uploaded the report with this month's numbers, revenue is up 9%…", body: ["Hi everyone,", "I uploaded the November report to the shared folder. Revenue is up 9% compared to October, and churn is stable.", "Shall we go over it on Monday?"], time: "8:15 AM", unread: true, starred: false, label: "Team" },
  { id: "m3", from: "Foster Studio", email: "billing@foster.example", subject: "Invoice F-2026-118", preview: "Attached is the payment receipt for the November invoice.", body: ["Good morning,", "Attached is the payment receipt for invoice F-2026-118.", "Best regards"], time: "Yesterday", unread: false, starred: false, attachment: "receipt.pdf" },
  { id: "m4", from: "Sarah Collins", email: "sarah@fenix.example", subject: "New onboarding draft", preview: "Here are the mockups for the new onboarding, let me know what you think before…", body: ["Emma,", "Here are the mockups for the new onboarding. We cut the steps from six to four.", "Let me know what you think before Thursday."], time: "Yesterday", unread: false, starred: true, label: "Design" },
  { id: "m5", from: "Andrew Cole", email: "andrew@halcyon.example", subject: "Problem with the import", preview: "When we import the products CSV, some rows get skipped…", body: ["Hi,", "When we import the products CSV, some rows get skipped without any error.", "Could you help us out?"], time: "Mon", unread: false, starred: false, label: "Support" },
  { id: "m6", from: "Elena Martin", email: "elena@fenix.example", subject: "December time off", preview: "I updated the calendar with the team's time off for December.", body: ["Hi,", "I updated the calendar with the team's time off for December. Please check that everything is right."], time: "Mon", unread: false, starred: false, label: "Team" },
];

function Sender({ name }: { name: string }) {
  return (
    <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full text-caption font-medium text-white" style={{ background: `oklch(0.6 0.15 ${hueOf(name)})` }}>
      {initials(name)}
    </span>
  );
}

type InboxProps = {
  messages?: ReadonlyArray<Message>;
  className?: string;
};

function Inbox({ messages: initialMessages = demoMessages, className }: InboxProps) {
  const id = useId();
  const isMobile = useIsMobile();
  const listRef = useRef<HTMLUListElement>(null);
  const [messages, setMessages] = useState(() => initialMessages.map((message, index) => (index === 0 ? { ...message, unread: false } : message)));
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(initialMessages[0]?.id ?? null);
  const [mobileReading, setMobileReading] = useState(false);
  const [reply, setReply] = useState("");

  const visible = useMemo(() => messages.filter((message) => (filter === "all" || message.unread) && `${message.from} ${message.subject} ${message.preview}`.toLowerCase().includes(query.trim().toLowerCase())), [messages, filter, query]);
  const current = messages.find((message) => message.id === selected) ?? null;

  const open = (messageId: string) => {
    setSelected(messageId);
    setMessages((list) => list.map((message) => (message.id === messageId ? { ...message, unread: false } : message)));
    if (isMobile) setMobileReading(true);
  };

  const takeOut = (messageId: string, notice: string) => {
    const position = messages.findIndex((message) => message.id === messageId);
    const removed = messages[position];
    if (!removed) return;
    const index = visible.findIndex((message) => message.id === messageId);
    const next = visible[index + 1] ?? visible[index - 1];
    setMessages((list) => list.filter((message) => message.id !== messageId));
    setSelected(next?.id ?? null);
    toast(notice, { action: { label: "Undo", onClick: () => setMessages((list) => [...list.slice(0, position), removed, ...list.slice(position)]) } });
  };

  const archive = (messageId: string) => takeOut(messageId, "Conversation archived");
  const moveToTrash = (messageId: string) => takeOut(messageId, "Conversation moved to trash");

  const onListKey = (event: KeyboardEvent<HTMLUListElement>) => {
    const index = visible.findIndex((message) => message.id === selected);
    if (event.key === "ArrowDown" || event.key === "j") {
      event.preventDefault();
      const next = visible[Math.min(visible.length - 1, index + 1)];
      if (next) open(next.id);
    } else if (event.key === "ArrowUp" || event.key === "k") {
      event.preventDefault();
      const previous = visible[Math.max(0, index - 1)];
      if (previous) open(previous.id);
    } else if (event.key === "e" && selected) {
      event.preventDefault();
      archive(selected);
    }
  };

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-message="${selected}"]`)?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!reply.trim() || !current) return;
    setReply("");
    toast.success(`Reply sent to ${current.from}`);
  };

  const list = (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-col gap-3 border-b border-border p-3">
        <div className="relative">
          <label htmlFor={`${id}-search`} className="sr-only">
            Search mail
          </label>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input id={`${id}-search`} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search…" className="h-9 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-body-sm pointer-coarse:text-body outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50" />
        </div>
        <SegmentedControl value={filter} onValueChange={setFilter} size="sm" aria-label="Filter" className="w-full">
          <SegmentedControlItem value="all">All</SegmentedControlItem>
          <SegmentedControlItem value="unread">Unread ({messages.filter((message) => message.unread).length})</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <ul ref={listRef} role="listbox" aria-label="Conversations" aria-activedescendant={selected ? `${id}-${selected}` : undefined} tabIndex={0} onKeyDown={onListKey} className="min-h-0 flex-1 overflow-y-auto p-2 outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50">
        <AnimatePresence initial={false}>
          {visible.map((message) => {
            const active = message.id === selected;
            return (
              <motion.li key={message.id} id={`${id}-${message.id}`} data-message={message.id} role="option" aria-selected={active} layout exit={{ opacity: 0, height: 0 }} transition={spring.snappy} onClick={() => open(message.id)} className={cn("relative flex cursor-pointer gap-3 rounded-xl p-3 transition-colors", active ? "bg-accent" : "hover:bg-accent/50")}>
                <Sender name={message.from} />
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="flex items-center gap-2">
                    <span className={cn("truncate text-body-sm", message.unread ? "font-semibold" : "font-medium")}>{message.from}</span>
                    <span className="ml-auto shrink-0 text-caption text-muted-foreground">{message.time}</span>
                  </span>
                  <span className={cn("truncate text-body-sm", message.unread ? "text-foreground" : "text-muted-foreground")}>{message.subject}</span>
                  <span className="line-clamp-1 text-caption text-muted-foreground">{message.preview}</span>
                </span>
                {message.unread && <span className="absolute left-1 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-primary" aria-label="Unread" />}
              </motion.li>
            );
          })}
        </AnimatePresence>
        {visible.length === 0 && <li className="px-4 py-10 text-center text-body-sm text-muted-foreground">No conversations.</li>}
      </ul>
      <p className="hidden items-center gap-1.5 border-t border-border px-3 py-2 text-caption text-muted-foreground md:flex">
        <Kbd>↑</Kbd>
        <Kbd>↓</Kbd> to move, <Kbd>E</Kbd> to archive
      </p>
    </div>
  );

  const reader = current ? (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center gap-1 border-b border-border p-2">
        {isMobile && (
          <Button variant="ghost" size="icon-sm" aria-label="Back to list" onClick={() => setMobileReading(false)}>
            <ArrowLeft />
          </Button>
        )}
        <Button variant="ghost" size="icon-sm" aria-label="Archive" onClick={() => archive(current.id)}>
          <Archive />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Delete" onClick={() => moveToTrash(current.id)}>
          <Trash2 />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-pressed={current.starred} aria-label={current.starred ? "Remove star" : "Add star"} onClick={() => setMessages((list) => list.map((message) => (message.id === current.id ? { ...message, starred: !message.starred } : message)))} className="ml-auto">
          <Star className={cn(current.starred && "fill-fenix-amber-9 text-fenix-amber-9")} />
        </Button>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.article key={current.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={spring.snappy} className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <header className="flex flex-col gap-4 border-b border-border p-5">
            <h2 className="text-title">{current.subject}</h2>
            <div className="flex items-center gap-3">
              <Sender name={current.from} />
              <span className="flex min-w-0 flex-col">
                <span className="text-body-sm font-medium">{current.from}</span>
                <span className="truncate text-caption text-muted-foreground">{current.email}</span>
              </span>
              <span className="ml-auto text-caption text-muted-foreground">{current.time}</span>
            </div>
          </header>
          <div className="flex flex-col gap-3 p-5 text-body-sm leading-relaxed">
            {current.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            {current.attachment && (
              <a href="#" className="mt-2 inline-flex w-fit items-center gap-2 rounded-xl border border-border px-3 py-2 text-body-sm transition-colors hover:bg-accent">
                <Paperclip className="size-4 text-muted-foreground" aria-hidden="true" />
                {current.attachment}
              </a>
            )}
          </div>
          <form onSubmit={send} className="mt-auto flex flex-col gap-2 border-t border-border p-4">
            <label htmlFor={`${id}-reply`} className="flex items-center gap-2 text-footnote text-muted-foreground">
              <Reply className="size-3.5" aria-hidden="true" />
              Reply to {current.from}
            </label>
            <Textarea id={`${id}-reply`} value={reply} onChange={(event) => setReply(event.target.value)} placeholder="Write your reply…" className="min-h-24" />
            <div className="flex justify-end">
              <Button type="submit" size="sm" disabled={!reply.trim()}>
                <Send />
                Send
              </Button>
            </div>
          </form>
        </motion.article>
      </AnimatePresence>
    </div>
  ) : (
    <Empty className="h-full">
      <EmptyHeader>
        <EmptyMedia>
          <InboxIcon />
        </EmptyMedia>
        <EmptyTitle>No conversation open</EmptyTitle>
        <EmptyDescription>Pick one from the list.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );

  return (
    <div data-slot="inbox" className={cn("h-[calc(100svh-3.5rem)] min-h-[32rem] overflow-hidden", className)}>
      {isMobile ? (
        <div className="h-full">{mobileReading ? reader : list}</div>
      ) : (
        <ResizablePanelGroup orientation="horizontal">
          <ResizablePanel defaultSize="38" minSize="24" maxSize="55">
            {list}
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel minSize="35">{reader}</ResizablePanel>
        </ResizablePanelGroup>
      )}
    </div>
  );
}

export { Inbox };
