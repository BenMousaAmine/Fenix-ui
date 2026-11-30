"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Calendar, GripVertical, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/registry/fenix-ui/ui/avatar";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";

export type KanbanCard = {
  id: string;
  title: string;
  tag?: { label: string; tone: "info" | "success" | "warning" | "danger" | "secondary" };
  assignee?: string;
  due?: string;
};

export type KanbanColumn = {
  id: string;
  title: string;
  cards: Array<KanbanCard>;
};

const demo: Array<KanbanColumn> = [
  {
    id: "idee",
    title: "Idee",
    cards: [
      { id: "k1", title: "Modalità offline per l'app", tag: { label: "Ricerca", tone: "secondary" }, assignee: "GR" },
      { id: "k2", title: "Esportazione in PDF dei report", tag: { label: "Funzione", tone: "info" }, assignee: "ML", due: "12 dic" },
    ],
  },
  {
    id: "da-fare",
    title: "Da fare",
    cards: [
      { id: "k3", title: "Nuova pagina dei prezzi", tag: { label: "Marketing", tone: "warning" }, assignee: "SC", due: "4 dic" },
      { id: "k4", title: "Inviti al team via link", tag: { label: "Funzione", tone: "info" }, assignee: "AB" },
      { id: "k5", title: "Errore nel calcolo IVA", tag: { label: "Bug", tone: "danger" }, assignee: "GR", due: "2 dic" },
    ],
  },
  {
    id: "in-corso",
    title: "In corso",
    cards: [
      { id: "k6", title: "Dock in vetro per la home", tag: { label: "Design", tone: "secondary" }, assignee: "LT", due: "3 dic" },
      { id: "k7", title: "Migrazione al nuovo database", tag: { label: "Piattaforma", tone: "warning" }, assignee: "FD" },
    ],
  },
  {
    id: "fatto",
    title: "Fatto",
    cards: [{ id: "k8", title: "Tema personalizzabile", tag: { label: "Rilasciato", tone: "success" }, assignee: "EP" }],
  },
];

type Drag = { card: KanbanCard; from: string; startX: number; startY: number; x: number; y: number; offsetX: number; offsetY: number; width: number; active: boolean };
type Target = { column: string; index: number };

function move(columns: Array<KanbanColumn>, cardId: string, target: Target): Array<KanbanColumn> {
  const card = columns.flatMap((column) => column.cards).find((entry) => entry.id === cardId);
  if (!card) return columns;
  const without = columns.map((column) => ({ ...column, cards: column.cards.filter((entry) => entry.id !== cardId) }));
  return without.map((column) => {
    if (column.id !== target.column) return column;
    const cards = [...column.cards];
    cards.splice(Math.min(target.index, cards.length), 0, card);
    return { ...column, cards };
  });
}

function locate(columns: Array<KanbanColumn>, cardId: string): { column: number; index: number } {
  for (let column = 0; column < columns.length; column += 1) {
    const index = columns[column]?.cards.findIndex((card) => card.id === cardId) ?? -1;
    if (index >= 0) return { column, index };
  }
  return { column: -1, index: -1 };
}

type KanbanProps = {
  columns?: Array<KanbanColumn>;
  onChange?: (columns: Array<KanbanColumn>) => void;
  className?: string;
};

function Kanban({ columns: initial = demo, onChange, className }: KanbanProps) {
  const [columns, setColumns] = useState(initial);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [target, setTarget] = useState<Target | null>(null);
  const [lifted, setLifted] = useState<{ id: string; snapshot: Array<KanbanColumn> } | null>(null);
  const [adding, setAdding] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const dragRef = useRef<Drag | null>(null);
  const targetRef = useRef<Target | null>(null);
  const columnRefs = useRef(new Map<string, HTMLDivElement | null>());
  const cardRefs = useRef(new Map<string, HTMLDivElement | null>());
  const focusAfter = useRef<string | null>(null);

  useEffect(() => {
    if (!focusAfter.current) return;
    cardRefs.current.get(focusAfter.current)?.focus();
    focusAfter.current = null;
  });

  const commit = (next: Array<KanbanColumn>) => {
    setColumns(next);
    onChange?.(next);
  };

  const describe = (state: Array<KanbanColumn>, cardId: string) => {
    const place = locate(state, cardId);
    const column = state[place.column];
    return column ? `colonna ${column.title}, posizione ${place.index + 1} di ${column.cards.length}` : "";
  };

  const findTarget = (x: number, y: number, cardId: string): Target | null => {
    for (const column of columns) {
      const node = columnRefs.current.get(column.id);
      if (!node) continue;
      const rect = node.getBoundingClientRect();
      if (x < rect.left || x > rect.right) continue;
      const cards = column.cards.filter((card) => card.id !== cardId);
      let index = cards.length;
      for (let position = 0; position < cards.length; position += 1) {
        const card = cards[position];
        const element = card ? cardRefs.current.get(card.id) : null;
        if (!element) continue;
        const box = element.getBoundingClientRect();
        if (y < box.top + box.height / 2) {
          index = position;
          break;
        }
      }
      return { column: column.id, index };
    }
    return null;
  };

  const onPointerDown = (event: PointerEvent<HTMLElement>, card: KanbanCard, from: string) => {
    if (event.button !== 0 || lifted) return;
    const handle = (event.target as HTMLElement).closest("[data-drag-handle]");
    if (event.pointerType !== "mouse" && !handle) return;
    const element = cardRefs.current.get(card.id);
    if (!element) return;
    const rect = element.getBoundingClientRect();
    event.currentTarget.setPointerCapture(event.pointerId);
    const next = { card, from, startX: event.clientX, startY: event.clientY, x: event.clientX, y: event.clientY, offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top, width: rect.width, active: false };
    dragRef.current = next;
    setDrag(next);
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const current = dragRef.current;
    if (!current) return;
    const active = current.active || Math.hypot(event.clientX - current.startX, event.clientY - current.startY) > 5;
    const next = { ...current, x: event.clientX, y: event.clientY, active };
    dragRef.current = next;
    setDrag(next);
    if (active) {
      const found = findTarget(event.clientX, event.clientY, current.card.id);
      targetRef.current = found;
      setTarget(found);
    }
  };

  const onPointerUp = () => {
    const current = dragRef.current;
    const found = targetRef.current;
    if (current?.active && found) {
      const next = move(columns, current.card.id, found);
      commit(next);
      setAnnouncement(`${current.card.title} spostata in ${describe(next, current.card.id)}`);
    }
    dragRef.current = null;
    targetRef.current = null;
    setDrag(null);
    setTarget(null);
  };

  const onCardKeyDown = (event: KeyboardEvent<HTMLDivElement>, card: KanbanCard) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      if (lifted?.id === card.id) {
        setLifted(null);
        setAnnouncement(`${card.title} rilasciata in ${describe(columns, card.id)}`);
      } else {
        setLifted({ id: card.id, snapshot: columns });
        setAnnouncement(`${card.title} sollevata, ${describe(columns, card.id)}. Usa le frecce per spostarla, Spazio per rilasciarla, Esc per annullare.`);
      }
      return;
    }
    if (lifted?.id !== card.id) return;
    if (event.key === "Escape") {
      event.preventDefault();
      setColumns(lifted.snapshot);
      setLifted(null);
      focusAfter.current = card.id;
      setAnnouncement(`Spostamento annullato, ${card.title} è tornata al suo posto`);
      return;
    }
    const place = locate(columns, card.id);
    const moves: Record<string, () => Target | null> = {
      ArrowUp: () => (place.index > 0 ? { column: columns[place.column]?.id ?? "", index: place.index - 1 } : null),
      ArrowDown: () => {
        const column = columns[place.column];
        return column && place.index < column.cards.length - 1 ? { column: column.id, index: place.index + 1 } : null;
      },
      ArrowLeft: () => {
        const column = columns[place.column - 1];
        return column ? { column: column.id, index: Math.min(place.index, column.cards.length) } : null;
      },
      ArrowRight: () => {
        const column = columns[place.column + 1];
        return column ? { column: column.id, index: Math.min(place.index, column.cards.length) } : null;
      },
    };
    const resolver = moves[event.key];
    if (!resolver) return;
    event.preventDefault();
    const next = resolver();
    if (!next) return;
    const state = move(columns, card.id, next);
    setColumns(state);
    focusAfter.current = card.id;
    setAnnouncement(describe(state, card.id));
  };

  const addCard = (columnId: string) => {
    const title = draft.trim();
    if (!title) return;
    commit(columns.map((column) => (column.id === columnId ? { ...column, cards: [...column.cards, { id: `k-${Date.now()}`, title }] } : column)));
    setDraft("");
    setAdding(null);
  };

  return (
    <div data-slot="kanban" className={cn("relative", className)} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
      <div className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:thin]">
        {columns.map((column) => (
          <section key={column.id} aria-label={column.title} className="flex w-72 shrink-0 flex-col gap-2 rounded-2xl bg-muted/60 p-2.5 ring-1 ring-inset ring-border">
            <header className="flex items-center justify-between px-1.5 py-1">
              <h3 className="text-body-sm font-semibold">{column.title}</h3>
              <span className="rounded-full bg-card px-2 text-caption tabular-nums text-muted-foreground ring-1 ring-border">{column.cards.length}</span>
            </header>
            <div
              ref={(node) => {
                columnRefs.current.set(column.id, node);
              }}
              role="list"
              className={cn("flex min-h-16 flex-col gap-2 rounded-xl transition-colors duration-150", drag?.active && target?.column === column.id && "bg-fenix-blue-2")}
            >
              {column.cards.map((card, index) => {
                const dragging = drag?.active && drag.card.id === card.id;
                const showLine = drag?.active && target?.column === column.id && target.index === index && drag.card.id !== card.id;
                return (
                  <div key={card.id} role="listitem" className="flex flex-col gap-2">
                    {showLine && <span aria-hidden="true" className="h-0.5 rounded-full bg-primary" />}
                    <div
                      ref={(node) => {
                        cardRefs.current.set(card.id, node);
                      }}
                      tabIndex={0}
                      aria-roledescription="scheda trascinabile"
                      aria-pressed={lifted?.id === card.id}
                      aria-label={`${card.title}${card.due ? `, scade il ${card.due}` : ""}`}
                      onPointerDown={(event) => onPointerDown(event, card, column.id)}
                      onKeyDown={(event) => onCardKeyDown(event, card)}
                      className={cn(
                        "group/card relative flex select-none flex-col gap-2.5 rounded-xl border border-border bg-card p-3 shadow-xs outline-none transition-[opacity,box-shadow,border-color] duration-150 hover:border-fenix-gray-8 focus-visible:ring-3 focus-visible:ring-ring/50 md:cursor-grab",
                        dragging && "opacity-40",
                        lifted?.id === card.id && "border-primary shadow-lg ring-3 ring-ring/40",
                      )}
                    >
                      <div className="flex items-start gap-2">
                        <span className="min-w-0 flex-1 text-body-sm font-medium">{card.title}</span>
                        <span data-drag-handle aria-hidden="true" className="-mr-1 -mt-0.5 flex size-6 shrink-0 touch-none items-center justify-center rounded-md text-muted-foreground hover:bg-accent md:opacity-0 md:group-hover/card:opacity-100">
                          <GripVertical className="size-4" />
                        </span>
                      </div>
                      {(card.tag || card.assignee || card.due) && (
                        <div className="flex items-center gap-2">
                          {card.tag && (
                            <Badge variant={card.tag.tone} size="sm">
                              {card.tag.label}
                            </Badge>
                          )}
                          {card.due && (
                            <span className="flex items-center gap-1 text-caption text-muted-foreground">
                              <Calendar className="size-3.5" aria-hidden="true" />
                              {card.due}
                            </span>
                          )}
                          {card.assignee && (
                            <Avatar size="xs" className="ml-auto">
                              <AvatarFallback>{card.assignee}</AvatarFallback>
                            </Avatar>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              {drag?.active && target?.column === column.id && target.index >= column.cards.filter((card) => card.id !== drag.card.id).length && (
                <span aria-hidden="true" className="h-0.5 rounded-full bg-primary" />
              )}
            </div>
            {adding === column.id ? (
              <form
                className="flex flex-col gap-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  addCard(column.id);
                }}
              >
                <Input
                  autoFocus
                  size="sm"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setAdding(null);
                  }}
                  placeholder="Titolo della scheda"
                  aria-label={`Nuova scheda in ${column.title}`}
                />
                <div className="flex gap-2">
                  <Button size="xs" type="submit">
                    Aggiungi
                  </Button>
                  <Button size="xs" variant="ghost" type="button" onClick={() => setAdding(null)}>
                    Annulla
                  </Button>
                </div>
              </form>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                className="justify-start text-muted-foreground"
                onClick={() => {
                  setAdding(column.id);
                  setDraft("");
                }}
              >
                <Plus />
                Aggiungi una scheda
              </Button>
            )}
          </section>
        ))}
      </div>
      {drag?.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-[var(--fenix-z-overlay)] flex rotate-2 flex-col gap-2 rounded-xl border border-primary bg-card p-3 text-body-sm font-medium shadow-2xl"
          style={{ left: drag.x - drag.offsetX, top: drag.y - drag.offsetY, width: drag.width }}
        >
          {drag.card.title}
        </div>
      )}
      <p className="sr-only" aria-live="assertive">
        {announcement}
      </p>
    </div>
  );
}

export { Kanban };
