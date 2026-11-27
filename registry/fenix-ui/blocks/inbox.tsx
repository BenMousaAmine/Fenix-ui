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
  { id: "m1", from: "Laura Fontana", email: "laura@lumen.example", subject: "Rinnovo del contratto 2027", preview: "Ciao Giulia, abbiamo visto la proposta e vorremmo aggiungere il modulo magazzino…", body: ["Ciao Giulia,", "abbiamo visto la proposta di rinnovo e siamo d'accordo sul piano Business. Vorremmo aggiungere il modulo magazzino da gennaio, per i due negozi nuovi.", "Puoi mandarci un preventivo aggiornato entro venerdì?", "Grazie, Laura"], time: "09:42", unread: true, starred: true, attachment: "proposta-2027.pdf", label: "Clienti" },
  { id: "m2", from: "Marco Bellini", email: "marco@fenix.example", subject: "Report di novembre pronto", preview: "Ho caricato il report con i numeri del mese, i ricavi sono sopra del 9%…", body: ["Ciao a tutti,", "ho caricato il report di novembre nella cartella condivisa. I ricavi sono sopra del 9% rispetto a ottobre, l'abbandono è stabile.", "Ne parliamo lunedì?"], time: "08:15", unread: true, starred: false, label: "Team" },
  { id: "m3", from: "Studio Ferri", email: "amministrazione@ferri.example", subject: "Fattura F-2026-118", preview: "In allegato trovate la ricevuta del pagamento della fattura di novembre.", body: ["Buongiorno,", "in allegato trovate la ricevuta del pagamento della fattura F-2026-118.", "Cordiali saluti"], time: "ieri", unread: false, starred: false, attachment: "ricevuta.pdf" },
  { id: "m4", from: "Sara Conti", email: "sara@fenix.example", subject: "Bozza della nuova onboarding", preview: "Ti mando i mockup della nuova onboarding, dimmi cosa ne pensi prima di…", body: ["Giulia,", "ti mando i mockup della nuova onboarding. Abbiamo ridotto i passi da sei a quattro.", "Dimmi cosa ne pensi prima di giovedì."], time: "ieri", unread: false, starred: true, label: "Design" },
  { id: "m5", from: "Andrea Costa", email: "andrea@halcyon.example", subject: "Problema con l'importazione", preview: "Quando importiamo il CSV dei prodotti alcune righe vengono saltate…", body: ["Ciao,", "quando importiamo il CSV dei prodotti alcune righe vengono saltate senza errore.", "Ci date una mano?"], time: "lun", unread: false, starred: false, label: "Supporto" },
  { id: "m6", from: "Elena Marino", email: "elena@fenix.example", subject: "Ferie di dicembre", preview: "Ho aggiornato il calendario con le ferie del team per dicembre.", body: ["Ciao,", "ho aggiornato il calendario con le ferie del team per dicembre. Controllate che sia tutto giusto."], time: "lun", unread: false, starred: false, label: "Team" },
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

  const archive = (messageId: string) => {
    const index = visible.findIndex((message) => message.id === messageId);
    const next = visible[index + 1] ?? visible[index - 1];
    const removed = messages.find((message) => message.id === messageId);
    setMessages((list) => list.filter((message) => message.id !== messageId));
    setSelected(next?.id ?? null);
    if (removed) toast("Conversazione archiviata", { action: { label: "Annulla", onClick: () => setMessages((list) => [removed, ...list]) } });
  };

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
    toast.success(`Risposta inviata a ${current.from}`);
  };

  const list = (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-col gap-3 border-b border-border p-3">
        <div className="relative">
          <label htmlFor={`${id}-search`} className="sr-only">
            Cerca nella posta
          </label>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input id={`${id}-search`} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cerca…" className="h-9 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-body-sm outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50" />
        </div>
        <SegmentedControl value={filter} onValueChange={setFilter} size="sm" aria-label="Filtro" className="w-full">
          <SegmentedControlItem value="all">Tutte</SegmentedControlItem>
          <SegmentedControlItem value="unread">Da leggere ({messages.filter((message) => message.unread).length})</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <ul ref={listRef} role="listbox" aria-label="Conversazioni" aria-activedescendant={selected ? `${id}-${selected}` : undefined} tabIndex={0} onKeyDown={onListKey} className="min-h-0 flex-1 overflow-y-auto p-2 outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50">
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
                {message.unread && <span className="absolute left-1 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-primary" aria-label="Da leggere" />}
              </motion.li>
            );
          })}
        </AnimatePresence>
        {visible.length === 0 && <li className="px-4 py-10 text-center text-body-sm text-muted-foreground">Nessuna conversazione.</li>}
      </ul>
      <p className="hidden items-center gap-1.5 border-t border-border px-3 py-2 text-caption text-muted-foreground md:flex">
        <Kbd>↑</Kbd>
        <Kbd>↓</Kbd> per muoverti, <Kbd>E</Kbd> per archiviare
      </p>
    </div>
  );

  const reader = current ? (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center gap-1 border-b border-border p-2">
        {isMobile && (
          <Button variant="ghost" size="icon-sm" aria-label="Torna alla lista" onClick={() => setMobileReading(false)}>
            <ArrowLeft />
          </Button>
        )}
        <Button variant="ghost" size="icon-sm" aria-label="Archivia" onClick={() => archive(current.id)}>
          <Archive />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Elimina" onClick={() => archive(current.id)}>
          <Trash2 />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-pressed={current.starred} aria-label={current.starred ? "Togli la stella" : "Aggiungi una stella"} onClick={() => setMessages((list) => list.map((message) => (message.id === current.id ? { ...message, starred: !message.starred } : message)))} className="ml-auto">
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
              Rispondi a {current.from}
            </label>
            <Textarea id={`${id}-reply`} value={reply} onChange={(event) => setReply(event.target.value)} placeholder="Scrivi la risposta…" className="min-h-24" />
            <div className="flex justify-end">
              <Button type="submit" size="sm" disabled={!reply.trim()}>
                <Send />
                Invia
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
        <EmptyTitle>Nessuna conversazione aperta</EmptyTitle>
        <EmptyDescription>Scegline una dalla lista.</EmptyDescription>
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
