"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion, Reorder, useDragControls } from "motion/react";
import { CalendarDays, ChevronDown, GripVertical, Plus, Star, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

type Due = "oggi" | "domani" | "settimana" | "scaduta" | "nessuna";

type Task = { id: string; title: string; due: Due; important: boolean; done: boolean; project?: string };

const dueStyle: Record<Due, { label: string; className: string }> = {
  scaduta: { label: "Scaduta", className: "text-danger-text" },
  oggi: { label: "Oggi", className: "text-primary" },
  domani: { label: "Domani", className: "text-muted-foreground" },
  settimana: { label: "Questa settimana", className: "text-muted-foreground" },
  nessuna: { label: "Senza data", className: "text-muted-foreground" },
};

const dueOptions = [
  { value: "oggi", label: "Oggi" },
  { value: "domani", label: "Domani" },
  { value: "settimana", label: "Questa settimana" },
  { value: "nessuna", label: "Senza data" },
];

const seed: ReadonlyArray<Task> = [
  { id: "t1", title: "Mandare il preventivo a Lumen", due: "scaduta", important: true, done: false, project: "Vendite" },
  { id: "t2", title: "Rivedere i mockup dell'onboarding", due: "oggi", important: false, done: false, project: "Design" },
  { id: "t3", title: "Chiamare il commercialista per l'IVA", due: "oggi", important: true, done: false },
  { id: "t4", title: "Preparare le slide del report", due: "domani", important: false, done: false, project: "Report" },
  { id: "t5", title: "Rispondere al ticket di Halcyon", due: "settimana", important: false, done: false, project: "Supporto" },
  { id: "t6", title: "Aggiornare il listino prezzi", due: "oggi", important: false, done: true },
];

type View = "oggi" | "prossime" | "importanti";

function TaskRow({ task, onChange, onDelete }: { task: Task; onChange: (task: Task) => void; onDelete: (task: Task) => void }) {
  const controls = useDragControls();
  return (
    <Reorder.Item value={task} dragListener={false} dragControls={controls} layout transition={spring.snappy} className="group/task relative flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5 shadow-xs" whileDrag={{ scale: 1.02, boxShadow: "var(--shadow-lg)" }}>
      <button type="button" aria-label={`Trascina per riordinare: ${task.title}`} onPointerDown={(event) => controls.start(event)} className="cursor-grab touch-none text-muted-foreground opacity-40 transition-opacity active:cursor-grabbing group-hover/task:opacity-100 max-sm:opacity-100">
        <GripVertical className="size-4" />
      </button>
      <Checkbox checked={task.done} onCheckedChange={(checked) => onChange({ ...task, done: checked === true })} aria-label={`Completa: ${task.title}`} />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="relative w-fit max-w-full truncate text-body-sm">
          {task.title}
          <motion.span aria-hidden="true" className="absolute left-0 top-1/2 h-px w-full origin-left bg-muted-foreground" initial={false} animate={{ scaleX: task.done ? 1 : 0 }} transition={spring.smooth} />
        </span>
        <span className="flex items-center gap-2 text-caption">
          <span className={cn("inline-flex items-center gap-1", dueStyle[task.due].className)}>
            <CalendarDays className="size-3" aria-hidden="true" />
            {dueStyle[task.due].label}
          </span>
          {task.project && <span className="text-muted-foreground">· {task.project}</span>}
        </span>
      </span>
      <button type="button" aria-pressed={task.important} aria-label={task.important ? "Togli da importanti" : "Segna come importante"} onClick={() => onChange({ ...task, important: !task.important })} className="rounded-md p-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <motion.span animate={task.important ? { scale: [1, 1.3, 1] } : { scale: 1 }} transition={spring.delight} className="block">
          <Star className={cn("size-4", task.important ? "fill-fenix-amber-9 text-fenix-amber-9" : "text-muted-foreground")} />
        </motion.span>
      </button>
      <Button variant="ghost" size="icon-xs" aria-label={`Elimina: ${task.title}`} onClick={() => onDelete(task)} className="opacity-0 transition-opacity focus-visible:opacity-100 group-hover/task:opacity-100 max-sm:opacity-100">
        <Trash2 />
      </Button>
    </Reorder.Item>
  );
}

function TaskList({ initialTasks = seed, className }: { initialTasks?: ReadonlyArray<Task>; className?: string }) {
  const id = useId();
  const [tasks, setTasks] = useState(() => [...initialTasks]);
  const [view, setView] = useState<View>("oggi");
  const [title, setTitle] = useState("");
  const [due, setDue] = useState<Due>("oggi");
  const [showDone, setShowDone] = useState(false);

  const matches = (task: Task) => (view === "oggi" ? task.due === "oggi" || task.due === "scaduta" : view === "importanti" ? task.important : task.due === "domani" || task.due === "settimana" || task.due === "nessuna");
  const open = useMemo(() => tasks.filter((task) => !task.done && matches(task)), [tasks, view]);
  const done = useMemo(() => tasks.filter((task) => task.done && matches(task)), [tasks, view]);
  const counts = { oggi: tasks.filter((task) => !task.done && (task.due === "oggi" || task.due === "scaduta")).length, prossime: tasks.filter((task) => !task.done && ["domani", "settimana", "nessuna"].includes(task.due)).length, importanti: tasks.filter((task) => !task.done && task.important).length };

  const update = (next: Task) => setTasks((list) => list.map((task) => (task.id === next.id ? next : task)));
  const remove = (target: Task) => setTasks((list) => list.filter((task) => task.id !== target.id));

  const reorder = (ordered: Array<Task>) => {
    const ids = new Set(ordered.map((task) => task.id));
    const rest = tasks.filter((task) => !ids.has(task.id));
    setTasks([...ordered, ...rest]);
  };

  const add = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = title.trim();
    if (!text) return;
    setTasks((list) => [{ id: `t${Date.now()}`, title: text, due, important: view === "importanti", done: false }, ...list]);
    setTitle("");
  };

  return (
    <div data-slot="task-list" className={cn("mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8 md:px-6", className)}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-title-lg">Attività</h1>
          <p className="text-body-sm text-muted-foreground">{counts.oggi === 0 ? "Niente per oggi, ottimo lavoro." : `${counts.oggi} da fare oggi`}</p>
        </div>
        <SegmentedControl value={view} onValueChange={setView} size="sm" aria-label="Vista">
          <SegmentedControlItem value="oggi">Oggi {counts.oggi > 0 && `· ${counts.oggi}`}</SegmentedControlItem>
          <SegmentedControlItem value="prossime">Prossime {counts.prossime > 0 && `· ${counts.prossime}`}</SegmentedControlItem>
          <SegmentedControlItem value="importanti">Importanti {counts.importanti > 0 && `· ${counts.importanti}`}</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <form onSubmit={add} className="flex gap-2 rounded-2xl border border-border bg-card p-1.5 focus-within:ring-3 focus-within:ring-ring/50">
        <label htmlFor={`${id}-title`} className="sr-only">
          Nuova attività
        </label>
        <span className="flex items-center pl-2 text-muted-foreground">
          <Plus className="size-4" aria-hidden="true" />
        </span>
        <input id={`${id}-title`} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Aggiungi un'attività e premi Invio" className="min-w-0 flex-1 bg-transparent text-body-sm outline-none placeholder:text-muted-foreground" />
        <Select items={dueOptions} value={due} onValueChange={(value) => setDue(value as Due)}>
          <SelectTrigger size="sm" aria-label="Scadenza" className="w-40 border-0 bg-muted shadow-none">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {dueOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button type="submit" size="sm" disabled={!title.trim()}>
          Aggiungi
        </Button>
      </form>
      {open.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border px-6 py-10 text-center text-body-sm text-muted-foreground">Nessuna attività in questa vista.</p>
      ) : (
        <Reorder.Group axis="y" values={open} onReorder={reorder} className="flex flex-col gap-2">
          <AnimatePresence initial={false}>
            {open.map((task) => (
              <TaskRow key={task.id} task={task} onChange={update} onDelete={remove} />
            ))}
          </AnimatePresence>
        </Reorder.Group>
      )}
      {done.length > 0 && (
        <div className="flex flex-col gap-2">
          <button type="button" aria-expanded={showDone} onClick={() => setShowDone((value) => !value)} className="flex w-fit items-center gap-1.5 text-footnote font-medium text-muted-foreground transition-colors hover:text-foreground">
            <ChevronDown className={cn("size-4 transition-transform", !showDone && "-rotate-90")} aria-hidden="true" />
            Completate ({done.length})
          </button>
          <AnimatePresence initial={false}>
            {showDone && (
              <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring.smooth} className="flex flex-col gap-2 overflow-hidden">
                {done.map((task) => (
                  <li key={task.id} className="flex items-center gap-3 rounded-xl px-3 py-2 text-body-sm text-muted-foreground">
                    <Checkbox checked onCheckedChange={(checked) => update({ ...task, done: checked === true })} aria-label={`Riapri: ${task.title}`} />
                    <span className="line-through">{task.title}</span>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

export { TaskList };
