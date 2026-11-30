"use client";

import { useState } from "react";
import { Check, Copy, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { CopyCommand } from "@/components/showcase/copy-command";
import { Scene } from "@/components/showcase/scene";
import { initialValues, specs, type Control, type Spec, type Value, type Values } from "@/components/showcase/configurator-specs";
import { ThemeCustomizer } from "@/registry/fenix-ui/components/theme-customizer";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { Slider } from "@/registry/fenix-ui/ui/slider";
import { Switch } from "@/registry/fenix-ui/ui/switch";

type Stage = "page" | "grid" | "scene";

const stages: Array<{ value: Stage; label: string }> = [
  { value: "page", label: "Pagina" },
  { value: "grid", label: "Griglia" },
  { value: "scene", label: "Scena" },
];

const firstSpec = specs[0] as Spec;

function ControlField({ control, value, onChange }: { control: Control; value: Value | undefined; onChange: (value: Value) => void }) {
  const id = `control-${control.name}`;
  if (control.type === "toggle") {
    return (
      <label className="flex items-center justify-between gap-3 text-body-sm">
        {control.label}
        <Switch size="sm" checked={value === true} onCheckedChange={(checked) => onChange(checked)} />
      </label>
    );
  }
  if (control.type === "text") {
    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={id} className="text-footnote text-muted-foreground">
          {control.label}
        </label>
        <Input id={id} size="sm" value={String(value ?? "")} onChange={(event) => onChange(event.target.value)} />
      </div>
    );
  }
  if (control.type === "range") {
    const current = typeof value === "number" ? value : control.initial;
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-footnote">
          <span className="text-muted-foreground">{control.label}</span>
          <span className="font-mono tabular-nums">{current}</span>
        </div>
        <Slider
          value={current}
          min={control.min}
          max={control.max}
          step={control.step ?? 1}
          onValueChange={(next) => onChange(Array.isArray(next) ? (next[0] ?? control.initial) : (next as number))}
          aria-label={control.label}
        />
      </div>
    );
  }
  const label = (option: string) => control.labels?.[option] ?? option;
  const current = String(value ?? control.initial);
  if (control.options.length <= 3 && control.options.every((option) => label(option).length <= 11)) {
    return (
      <div className="flex flex-col gap-1.5">
        <span className="text-footnote text-muted-foreground">{control.label}</span>
        <SegmentedControl aria-label={control.label} size="sm" value={current} onValueChange={(next) => onChange(next)} className="w-full">
          {control.options.map((option) => (
            <SegmentedControlItem key={option} value={option} className="px-2">
              {label(option)}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
    );
  }
  const items = control.options.map((option) => ({ value: option, label: label(option) }));
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-footnote text-muted-foreground">{control.label}</span>
      <Select items={items} value={current} onValueChange={(next) => onChange(String(next))}>
        <SelectTrigger size="sm" aria-label={control.label} className="w-full min-w-0">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="relative overflow-hidden rounded-2xl bg-fenix-gray-12 text-fenix-gray-1 dark:bg-black dark:text-fenix-gray-12">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
        <span className="font-mono text-caption text-white/60">tsx</span>
        <button
          type="button"
          onClick={() => void copy()}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-caption text-white/70 outline-none transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/40"
        >
          {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
          {copied ? "Copiato" : "Copia il codice"}
        </button>
      </div>
      <pre className="max-h-96 overflow-auto p-4 font-mono text-footnote leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function Configurator() {
  const [spec, setSpec] = useState<Spec>(firstSpec);
  const [values, setValues] = useState<Values>(() => initialValues(firstSpec));
  const [stage, setStage] = useState<Stage | null>(null);

  const choose = (next: Spec) => {
    setSpec(next);
    setValues(initialValues(next));
    setStage(null);
  };

  const update = (name: string, value: Value) => setValues((current) => ({ ...current, [name]: value }));
  const activeStage: Stage = stage ?? (spec.scene?.(values) ? "scene" : "page");
  const preview = <div className="flex w-full flex-wrap items-center justify-center gap-4">{spec.render(values)}</div>;
  const changed = spec.controls.some((control) => values[control.name] !== control.initial);

  return (
    <div className="grid gap-6 lg:grid-cols-[12rem_minmax(0,1fr)_17rem] lg:grid-rows-[auto_1fr]">
      <nav aria-label="Componenti" className="-mx-[var(--fenix-gutter)] overflow-x-auto px-[var(--fenix-gutter)] lg:row-span-2 lg:mx-0 lg:overflow-visible lg:px-0">
        <ul className="flex gap-1 lg:sticky lg:top-20 lg:flex-col">
          {specs.map((item) => (
            <li key={item.id} className="shrink-0">
              <button
                type="button"
                aria-current={item.id === spec.id ? "true" : undefined}
                onClick={() => choose(item)}
                className={cn(
                  "w-full rounded-lg px-3 py-1.5 text-left text-body-sm outline-none transition-colors duration-150 hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50",
                  item.id === spec.id ? "bg-accent font-medium text-foreground" : "text-muted-foreground",
                )}
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex min-w-0 flex-col gap-4 lg:col-start-2 lg:row-start-1">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1">
            <h2 className="text-title-sm">{spec.name}</h2>
            <p className="max-w-prose text-body-sm text-muted-foreground">{spec.description}</p>
          </div>
          <div className="flex items-center gap-2">
            <SegmentedControl aria-label="Sfondo dell'anteprima" size="sm" value={activeStage} onValueChange={setStage}>
              {stages.map((item) => (
                <SegmentedControlItem key={item.value} value={item.value}>
                  {item.label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
            <ThemeCustomizer />
          </div>
        </div>
        {activeStage === "scene" ? (
          <Scene className="flex min-h-56 items-center justify-center p-6 sm:min-h-80 sm:p-8">{preview}</Scene>
        ) : (
          <div
            className={cn(
              "flex min-h-56 items-center justify-center rounded-3xl border border-border p-6 sm:min-h-80 sm:p-8",
              activeStage === "grid" ? "bg-card bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px]" : "bg-background",
            )}
          >
            {preview}
          </div>
        )}
      </div>

      <aside aria-label="Opzioni" className="flex flex-col gap-4 lg:sticky lg:top-20 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:self-start">
        <div className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <p className="text-body-sm font-medium">Opzioni</p>
            <Button variant="ghost" size="xs" onClick={() => setValues(initialValues(spec))} disabled={!changed}>
              <RotateCcw />
              Ripristina
            </Button>
          </div>
          {spec.controls.map((control) => (
            <ControlField key={`${spec.id}-${control.name}`} control={control} value={values[control.name]} onChange={(value) => update(control.name, value)} />
          ))}
        </div>
        <p className="px-1 text-footnote text-muted-foreground">Il codice mostra solo le proprietà diverse dal default. Cambia il tema dal pulsante con il pallino: l&apos;anteprima lo segue.</p>
      </aside>

      <div className="flex min-w-0 flex-col gap-4 lg:col-start-2 lg:row-start-2">
        <CodeBlock code={spec.code(values)} />
        <CopyCommand command={`npx shadcn add @fenix-ui/${spec.item}`} />
      </div>
    </div>
  );
}
