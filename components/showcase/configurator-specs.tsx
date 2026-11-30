"use client";

import { useState, type ReactNode } from "react";
import { ArrowRight, Bell, Download, LayoutGrid, List, Search, Settings, Sparkles, Zap } from "lucide-react";
import { Alert, AlertActions, AlertDescription, AlertTitle } from "@/registry/fenix-ui/ui/alert";
import { Avatar, AvatarFallback, AvatarGroup, AvatarStatus } from "@/registry/fenix-ui/ui/avatar";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/registry/fenix-ui/ui/card";
import { CheckboxCard, RadioCard, RadioCardGroup } from "@/registry/fenix-ui/ui/choice-card";
import { Field, FieldDescription, FieldLabel } from "@/registry/fenix-ui/ui/field";
import { Input } from "@/registry/fenix-ui/ui/input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/registry/fenix-ui/ui/input-group";
import { Kbd } from "@/registry/fenix-ui/ui/kbd";
import { Label } from "@/registry/fenix-ui/ui/label";
import { Progress, ProgressLabel, ProgressRing, ProgressValue } from "@/registry/fenix-ui/ui/progress";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { Switch } from "@/registry/fenix-ui/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/fenix-ui/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/registry/fenix-ui/ui/tooltip";

export type Value = string | number | boolean;
export type Values = Record<string, Value>;

export type Control =
  | { type: "choice"; name: string; label: string; options: ReadonlyArray<string>; labels?: Record<string, string>; initial: string }
  | { type: "toggle"; name: string; label: string; initial: boolean }
  | { type: "text"; name: string; label: string; initial: string }
  | { type: "range"; name: string; label: string; min: number; max: number; step?: number; initial: number };

export type Spec = {
  id: string;
  name: string;
  item: string;
  description: string;
  controls: ReadonlyArray<Control>;
  scene?: (values: Values) => boolean;
  render: (values: Values) => ReactNode;
  code: (values: Values) => string;
};

function oneOf<T extends string>(value: Value | undefined, options: ReadonlyArray<T>): T {
  const match = options.find((option) => option === value);
  return match ?? (options[0] as T);
}

const text = (values: Values, name: string): string => String(values[name] ?? "");
const flag = (values: Values, name: string): boolean => values[name] === true;
const count = (values: Values, name: string): number => (typeof values[name] === "number" ? values[name] : Number(values[name]) || 0);

function prop(name: string, value: Value, initial: Value): string | null {
  if (value === initial) return null;
  if (typeof value === "boolean") return value ? name : `${name}={false}`;
  if (typeof value === "number") return `${name}={${value}}`;
  return `${name}="${value.replace(/"/g, "&quot;")}"`;
}

function props(entries: ReadonlyArray<readonly [string, Value, Value]>): Array<string> {
  return entries.map(([name, value, initial]) => prop(name, value, initial)).filter((entry): entry is string => entry !== null);
}

function indent(block: string): string {
  return block
    .split("\n")
    .map((line) => (line ? `  ${line}` : line))
    .join("\n");
}

function tag(name: string, attributes: ReadonlyArray<string>, children: ReadonlyArray<string> = []): string {
  const open = [name, ...attributes].join(" ");
  if (children.length === 0) return `<${open} />`;
  const [only] = children;
  if (children.length === 1 && only !== undefined && !only.includes("\n") && !only.startsWith("<") && open.length + only.length < 64) return `<${open}>${only}</${name}>`;
  return [`<${open}>`, ...children.map(indent), `</${name}>`].join("\n");
}

function file(imports: Record<string, ReadonlyArray<string>>, body: string): string {
  const lines = Object.entries(imports)
    .filter(([, names]) => names.length > 0)
    .map(([source, names]) => `import { ${[...new Set(names)].sort().join(", ")} } from "${source}";`);
  return `${lines.join("\n")}\n\n${body}`;
}

const ui = (name: string) => `@/components/ui/${name}`;

const buttonVariants = ["primary", "soft", "secondary", "outline", "ghost", "destructive", "destructive-soft", "link"] as const;
const buttonSizes = ["xs", "sm", "md", "lg", "xl"] as const;
const iconSizes = { xs: "icon-xs", sm: "icon-sm", md: "icon", lg: "icon-lg", xl: "icon-lg" } as const;
const buttonIcons = ["none", "start", "end", "only"] as const;

const buttonSpec: Spec = {
  id: "button",
  name: "Button",
  item: "button",
  description: "Otto varianti, cinque misure, forma a pillola, icone, caricamento e larghezza piena.",
  controls: [
    { type: "choice", name: "variant", label: "Variante", options: buttonVariants, initial: "primary" },
    { type: "choice", name: "size", label: "Misura", options: buttonSizes, initial: "md" },
    { type: "choice", name: "shape", label: "Forma", options: ["default", "pill"], labels: { default: "Standard", pill: "Pillola" }, initial: "default" },
    { type: "choice", name: "icon", label: "Icona", options: buttonIcons, labels: { none: "Nessuna", start: "Prima", end: "Dopo", only: "Solo icona" }, initial: "none" },
    { type: "text", name: "label", label: "Testo", initial: "Salva le modifiche" },
    { type: "toggle", name: "loading", label: "In caricamento", initial: false },
    { type: "toggle", name: "disabled", label: "Disabilitato", initial: false },
    { type: "toggle", name: "block", label: "Larghezza piena", initial: false },
  ],
  render: (values) => {
    const icon = oneOf(values.icon, buttonIcons);
    const size = oneOf(values.size, buttonSizes);
    const only = icon === "only";
    return (
      <div className={flag(values, "block") ? "w-full max-w-sm" : undefined}>
        <Button
          variant={oneOf(values.variant, buttonVariants)}
          size={only ? iconSizes[size] : size}
          shape={oneOf(values.shape, ["default", "pill"] as const)}
          loading={flag(values, "loading")}
          disabled={flag(values, "disabled")}
          block={flag(values, "block")}
          aria-label={only ? text(values, "label") : undefined}
        >
          {(icon === "start" || only) && <Sparkles />}
          {!only && text(values, "label")}
          {icon === "end" && <ArrowRight />}
        </Button>
      </div>
    );
  },
  code: (values) => {
    const icon = oneOf(values.icon, buttonIcons);
    const size = oneOf(values.size, buttonSizes);
    const only = icon === "only";
    const attributes = props([
      ["variant", text(values, "variant"), "primary"],
      ["size", only ? iconSizes[size] : size, "md"],
      ["shape", text(values, "shape"), "default"],
      ["block", flag(values, "block"), false],
      ["loading", flag(values, "loading"), false],
      ["disabled", flag(values, "disabled"), false],
    ]);
    if (only) attributes.push(`aria-label="${text(values, "label")}"`);
    const children = only ? ["<Sparkles />"] : [...(icon === "start" ? ["<Sparkles />"] : []), text(values, "label"), ...(icon === "end" ? ["<ArrowRight />"] : [])];
    const icons = [...(icon === "start" || only ? ["Sparkles"] : []), ...(icon === "end" ? ["ArrowRight"] : [])];
    return file({ "lucide-react": icons, [ui("button")]: ["Button"] }, tag("Button", attributes, children));
  },
};

const badgeVariants = ["info", "primary", "secondary", "outline", "success", "warning", "danger"] as const;
const badgeAppearances = ["soft", "solid", "outline", "glass"] as const;

const badgeSpec: Spec = {
  id: "badge",
  name: "Badge",
  item: "badge",
  description: "Sette toni in versione tenue, piena, contorno o vetro, tre misure e due forme.",
  controls: [
    { type: "choice", name: "variant", label: "Tono", options: badgeVariants, initial: "info" },
    { type: "choice", name: "appearance", label: "Aspetto", options: badgeAppearances, labels: { soft: "Tenue", solid: "Pieno", outline: "Contorno", glass: "Vetro" }, initial: "soft" },
    { type: "choice", name: "size", label: "Misura", options: ["sm", "md", "lg"], initial: "md" },
    { type: "choice", name: "shape", label: "Forma", options: ["pill", "square"], labels: { pill: "Pillola", square: "Quadrata" }, initial: "pill" },
    { type: "toggle", name: "dot", label: "Pallino", initial: true },
    { type: "text", name: "label", label: "Testo", initial: "Attivo" },
  ],
  scene: (values) => values.appearance === "glass",
  render: (values) => (
    <Badge
      variant={oneOf(values.variant, badgeVariants)}
      appearance={oneOf(values.appearance, badgeAppearances)}
      size={oneOf(values.size, ["sm", "md", "lg"] as const)}
      shape={oneOf(values.shape, ["pill", "square"] as const)}
      dot={flag(values, "dot")}
    >
      {text(values, "label")}
    </Badge>
  ),
  code: (values) =>
    file(
      { [ui("badge")]: ["Badge"] },
      tag(
        "Badge",
        props([
          ["variant", text(values, "variant"), "soft"],
          ["appearance", text(values, "appearance"), "soft"],
          ["size", text(values, "size"), "md"],
          ["shape", text(values, "shape"), "pill"],
          ["dot", flag(values, "dot"), false],
        ]),
        [text(values, "label")],
      ),
    ),
};

const inputSpec: Spec = {
  id: "input",
  name: "Input",
  item: "input",
  description: "Tre misure, versione riempita o in vetro, errore e disabilitato. Con Field arrivano etichetta e aiuto collegati.",
  controls: [
    { type: "choice", name: "size", label: "Misura", options: ["sm", "md", "lg"], initial: "md" },
    { type: "choice", name: "appearance", label: "Aspetto", options: ["default", "filled", "glass"], labels: { default: "Bordo", filled: "Riempito", glass: "Vetro" }, initial: "default" },
    { type: "text", name: "placeholder", label: "Segnaposto", initial: "nome@azienda.it" },
    { type: "toggle", name: "field", label: "Con etichetta e aiuto", initial: true },
    { type: "toggle", name: "invalid", label: "Errore", initial: false },
    { type: "toggle", name: "disabled", label: "Disabilitato", initial: false },
  ],
  scene: (values) => values.appearance === "glass",
  render: (values) => {
    const input = (
      <Input
        size={oneOf(values.size, ["sm", "md", "lg"] as const)}
        appearance={oneOf(values.appearance, ["default", "filled", "glass"] as const)}
        placeholder={text(values, "placeholder")}
        aria-invalid={flag(values, "invalid") || undefined}
        disabled={flag(values, "disabled")}
        aria-label={flag(values, "field") ? undefined : "Email"}
      />
    );
    if (!flag(values, "field")) return <div className="w-full max-w-sm">{input}</div>;
    return (
      <Field className="w-full max-w-sm">
        <FieldLabel>Email di lavoro</FieldLabel>
        {input}
        <FieldDescription>{flag(values, "invalid") ? "Controlla l'indirizzo: manca il dominio." : "La usiamo solo per le notifiche."}</FieldDescription>
      </Field>
    );
  },
  code: (values) => {
    const input = tag(
      "Input",
      props([
        ["size", text(values, "size"), "md"],
        ["appearance", text(values, "appearance"), "default"],
        ["placeholder", text(values, "placeholder"), ""],
        ["aria-invalid", flag(values, "invalid"), false],
        ["disabled", flag(values, "disabled"), false],
      ]),
    );
    if (!flag(values, "field")) return file({ [ui("input")]: ["Input"] }, input);
    return file(
      { [ui("field")]: ["Field", "FieldDescription", "FieldLabel"], [ui("input")]: ["Input"] },
      tag("Field", [], [tag("FieldLabel", [], ["Email di lavoro"]), input, tag("FieldDescription", [], ["La usiamo solo per le notifiche."])]),
    );
  },
};

const groupStarts = ["none", "icon", "text"] as const;
const groupEnds = ["none", "text", "button", "kbd"] as const;

const inputGroupSpec: Spec = {
  id: "input-group",
  name: "InputGroup",
  item: "input-group",
  description: "Icone, testo e pulsanti dentro il campo, con un solo bordo e un solo focus.",
  controls: [
    { type: "choice", name: "start", label: "Prima", options: groupStarts, labels: { none: "Niente", icon: "Icona", text: "Testo" }, initial: "icon" },
    { type: "choice", name: "end", label: "Dopo", options: groupEnds, labels: { none: "Niente", text: "Testo", button: "Pulsante", kbd: "Tasto" }, initial: "kbd" },
    { type: "choice", name: "size", label: "Misura", options: ["sm", "md", "lg"], initial: "md" },
    { type: "choice", name: "appearance", label: "Aspetto", options: ["default", "filled", "glass"], labels: { default: "Bordo", filled: "Riempito", glass: "Vetro" }, initial: "default" },
    { type: "text", name: "placeholder", label: "Segnaposto", initial: "Cerca nel workspace" },
  ],
  scene: (values) => values.appearance === "glass",
  render: (values) => {
    const start = oneOf(values.start, groupStarts);
    const end = oneOf(values.end, groupEnds);
    return (
      <InputGroup className="max-w-md" size={oneOf(values.size, ["sm", "md", "lg"] as const)} appearance={oneOf(values.appearance, ["default", "filled", "glass"] as const)}>
        {start === "icon" && (
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
        )}
        {start === "text" && <InputGroupAddon variant="text">https://</InputGroupAddon>}
        <InputGroupInput placeholder={text(values, "placeholder")} aria-label={text(values, "placeholder") || "Campo"} />
        {end === "text" && (
          <InputGroupAddon variant="text" align="end">
            .it
          </InputGroupAddon>
        )}
        {end === "button" && (
          <InputGroupAddon align="end">
            <InputGroupButton size="xs" variant="soft">
              Vai
            </InputGroupButton>
          </InputGroupAddon>
        )}
        {end === "kbd" && (
          <InputGroupAddon align="end" className="pr-2">
            <Kbd material={values.appearance === "glass" ? "glass" : "solid"}>⌘K</Kbd>
          </InputGroupAddon>
        )}
      </InputGroup>
    );
  },
  code: (values) => {
    const start = oneOf(values.start, groupStarts);
    const end = oneOf(values.end, groupEnds);
    const children = [
      ...(start === "icon" ? [tag("InputGroupAddon", [], ["<Search />"])] : []),
      ...(start === "text" ? [tag("InputGroupAddon", ['variant="text"'], ["https://"])] : []),
      tag("InputGroupInput", props([["placeholder", text(values, "placeholder"), ""]])),
      ...(end === "text" ? [tag("InputGroupAddon", ['variant="text"', 'align="end"'], [".it"])] : []),
      ...(end === "button" ? [tag("InputGroupAddon", ['align="end"'], [tag("InputGroupButton", ['size="xs"', 'variant="soft"'], ["Vai"])])] : []),
      ...(end === "kbd" ? [tag("InputGroupAddon", ['align="end"'], [tag("Kbd", values.appearance === "glass" ? ['material="glass"'] : [], ["⌘K"])])] : []),
    ];
    const names = ["InputGroup", "InputGroupInput", ...(start !== "none" || end !== "none" ? ["InputGroupAddon"] : []), ...(end === "button" ? ["InputGroupButton"] : [])];
    return file(
      { "lucide-react": start === "icon" ? ["Search"] : [], [ui("input-group")]: names, [ui("kbd")]: end === "kbd" ? ["Kbd"] : [] },
      tag(
        "InputGroup",
        props([
          ["size", text(values, "size"), "md"],
          ["appearance", text(values, "appearance"), "default"],
        ]),
        children,
      ),
    );
  },
};

const cities = [
  { value: "milano", label: "Milano" },
  { value: "roma", label: "Roma" },
  { value: "torino", label: "Torino" },
  { value: "napoli", label: "Napoli" },
];

const selectSpec: Spec = {
  id: "select",
  name: "Select",
  item: "select",
  description: "Lista in vetro smerigliato che nasce dal campo, con ricerca da tastiera.",
  controls: [
    { type: "choice", name: "size", label: "Misura", options: ["sm", "md"], initial: "md" },
    { type: "toggle", name: "placeholder", label: "Senza valore iniziale", initial: false },
    { type: "toggle", name: "disabled", label: "Disabilitato", initial: false },
  ],
  render: (values) => (
    <Select key={String(flag(values, "placeholder"))} items={cities} defaultValue={flag(values, "placeholder") ? null : "milano"} disabled={flag(values, "disabled")}>
      <SelectTrigger size={oneOf(values.size, ["sm", "md"] as const)} aria-label="Sede">
        <SelectValue placeholder="Scegli la sede" />
      </SelectTrigger>
      <SelectContent>
        {cities.map((city) => (
          <SelectItem key={city.value} value={city.value}>
            {city.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
  code: (values) =>
    file(
      { [ui("select")]: ["Select", "SelectContent", "SelectItem", "SelectTrigger", "SelectValue"] },
      [
        "const cities = [",
        '  { value: "milano", label: "Milano" },',
        '  { value: "roma", label: "Roma" },',
        "];",
        "",
        tag(
          "Select",
          ["items={cities}", ...(flag(values, "placeholder") ? [] : ['defaultValue="milano"']), ...props([["disabled", flag(values, "disabled"), false]])],
          [
            tag("SelectTrigger", props([["size", text(values, "size"), "md"]]), [tag("SelectValue", ['placeholder="Scegli la sede"'])]),
            tag("SelectContent", [], ["{cities.map((city) => (", indent(tag("SelectItem", ["key={city.value}", "value={city.value}"], ["{city.label}"])), "))}"]),
          ],
        ),
      ].join("\n"),
    ),
};

const switchSpec: Spec = {
  id: "switch",
  name: "Switch",
  item: "switch",
  description: "Tre misure, pieno o in vetro, con il pallino che scivola sulla molla micro.",
  controls: [
    { type: "choice", name: "size", label: "Misura", options: ["sm", "md", "lg"], initial: "md" },
    { type: "choice", name: "material", label: "Materiale", options: ["solid", "glass"], labels: { solid: "Pieno", glass: "Vetro" }, initial: "solid" },
    { type: "toggle", name: "checked", label: "Attivo all'inizio", initial: true },
    { type: "toggle", name: "disabled", label: "Disabilitato", initial: false },
    { type: "text", name: "label", label: "Etichetta", initial: "Notifiche push" },
  ],
  scene: (values) => values.material === "glass",
  render: (values) => (
    <Label>
      <Switch key={String(values.checked)} size={oneOf(values.size, ["sm", "md", "lg"] as const)} material={oneOf(values.material, ["solid", "glass"] as const)} defaultChecked={flag(values, "checked")} disabled={flag(values, "disabled")} />
      {text(values, "label")}
    </Label>
  ),
  code: (values) =>
    file(
      { [ui("label")]: ["Label"], [ui("switch")]: ["Switch"] },
      tag(
        "Label",
        [],
        [
          tag(
            "Switch",
            props([
              ["size", text(values, "size"), "md"],
              ["material", text(values, "material"), "solid"],
              ["defaultChecked", flag(values, "checked"), false],
              ["disabled", flag(values, "disabled"), false],
            ]),
          ),
          text(values, "label"),
        ],
      ),
    ),
};

const choiceItems = [
  { value: "base", label: "Base", description: "Fino a 3 progetti", aside: "0 €" },
  { value: "pro", label: "Pro", description: "Progetti illimitati", aside: "19 €" },
  { value: "team", label: "Team", description: "Ruoli e SSO", aside: "49 €" },
];

const choiceSpec: Spec = {
  id: "choice-card",
  name: "ChoiceCard",
  item: "choice-card",
  description: "Card selezionabili come radio o checkbox, per piani, spedizioni e opzioni.",
  controls: [
    { type: "choice", name: "kind", label: "Tipo", options: ["radio", "checkbox"], labels: { radio: "Una scelta", checkbox: "Più scelte" }, initial: "radio" },
    { type: "choice", name: "indicator", label: "Indicatore", options: ["end", "start", "none"], labels: { end: "Dopo", start: "Prima", none: "Nessuno" }, initial: "end" },
    { type: "choice", name: "columns", label: "Colonne", options: ["1", "2", "3"], initial: "3" },
    { type: "toggle", name: "icon", label: "Icona", initial: true },
    { type: "toggle", name: "aside", label: "Prezzo a lato", initial: true },
  ],
  render: (values) => {
    const indicator = oneOf(values.indicator, ["end", "start", "none"] as const);
    const columns = { "1": "", "2": "sm:grid-cols-2", "3": "sm:grid-cols-3" }[oneOf(values.columns, ["1", "2", "3"] as const)];
    const common = (item: (typeof choiceItems)[number]) => ({
      label: item.label,
      description: item.description,
      aside: flag(values, "aside") ? item.aside : undefined,
      icon: flag(values, "icon") ? <Zap /> : undefined,
      indicator,
    });
    if (values.kind === "checkbox") {
      return (
        <div className={`grid w-full gap-3 ${columns}`}>
          {choiceItems.map((item, index) => (
            <CheckboxCard key={item.value} defaultChecked={index === 1} {...common(item)} />
          ))}
        </div>
      );
    }
    return (
      <RadioCardGroup aria-label="Piano" defaultValue="pro" className={`w-full ${columns}`}>
        {choiceItems.map((item) => (
          <RadioCard key={item.value} value={item.value} {...common(item)} />
        ))}
      </RadioCardGroup>
    );
  },
  code: (values) => {
    const checkbox = values.kind === "checkbox";
    const cols = text(values, "columns");
    const card = tag(checkbox ? "CheckboxCard" : "RadioCard", [
      ...(checkbox ? [] : ['value="pro"']),
      'label="Pro"',
      'description="Progetti illimitati"',
      ...(flag(values, "aside") ? ['aside="19 €"'] : []),
      ...(flag(values, "icon") ? ["icon={<Zap />}"] : []),
      ...props([["indicator", text(values, "indicator"), "end"]]),
    ]);
    const grid = cols === "1" ? "grid gap-3" : `grid gap-3 sm:grid-cols-${cols}`;
    const body = checkbox ? tag("div", [`className="${grid}"`], [card]) : tag("RadioCardGroup", ['aria-label="Piano"', 'defaultValue="pro"', ...(cols === "1" ? [] : [`className="sm:grid-cols-${cols}"`])], [card]);
    return file({ "lucide-react": flag(values, "icon") ? ["Zap"] : [], [ui("choice-card")]: checkbox ? ["CheckboxCard"] : ["RadioCard", "RadioCardGroup"] }, body);
  },
};

const cardMaterials = ["solid", "tinted", "frosted-thin", "frosted-regular", "frosted-thick", "liquid-regular", "liquid-clear"] as const;
const cardVariants = ["default", "outline", "elevated", "dashed"] as const;

const cardSpec: Spec = {
  id: "card",
  name: "Card",
  item: "card",
  description: "Quattro varianti e sette materiali, dal pieno al vetro liquido.",
  controls: [
    { type: "choice", name: "variant", label: "Variante", options: cardVariants, labels: { default: "Predefinita", outline: "Contorno", elevated: "Rialzata", dashed: "Tratteggiata" }, initial: "default" },
    { type: "choice", name: "material", label: "Materiale", options: cardMaterials, initial: "solid" },
    { type: "toggle", name: "interactive", label: "Si alza al passaggio", initial: false },
    { type: "toggle", name: "footer", label: "Con azioni", initial: true },
  ],
  scene: (values) => values.material !== "solid",
  render: (values) => (
    <Card variant={oneOf(values.variant, cardVariants)} material={oneOf(values.material, cardMaterials)} interactive={flag(values, "interactive")} className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Piano Pro</CardTitle>
        <CardDescription>Progetti illimitati e analisi avanzate.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-display-sm tabular-nums tracking-tight">19 €</p>
      </CardContent>
      {flag(values, "footer") && (
        <CardFooter>
          <Button size="sm">Scegli Pro</Button>
          <Button size="sm" variant="ghost">
            Dettagli
          </Button>
        </CardFooter>
      )}
    </Card>
  ),
  code: (values) => {
    const names = ["Card", "CardContent", "CardDescription", "CardHeader", "CardTitle", ...(flag(values, "footer") ? ["CardFooter"] : [])];
    return file(
      { [ui("button")]: flag(values, "footer") ? ["Button"] : [], [ui("card")]: names },
      tag(
        "Card",
        props([
          ["variant", text(values, "variant"), "default"],
          ["material", text(values, "material"), "solid"],
          ["interactive", flag(values, "interactive"), false],
        ]),
        [
          tag("CardHeader", [], [tag("CardTitle", [], ["Piano Pro"]), tag("CardDescription", [], ["Progetti illimitati e analisi avanzate."])]),
          tag("CardContent", [], ["19 €"]),
          ...(flag(values, "footer") ? [tag("CardFooter", [], [tag("Button", ['size="sm"'], ["Scegli Pro"]), tag("Button", ['size="sm"', 'variant="ghost"'], ["Dettagli"])])] : []),
        ],
      ),
    );
  },
};

const tabsVariants = ["segment", "line", "pill", "glass"] as const;

const tabsSpec: Spec = {
  id: "tabs",
  name: "Tabs",
  item: "tabs",
  description: "Segmento, linea, pillola o vetro, tre misure, orizzontali o verticali. L'indicatore scorre tra le voci.",
  controls: [
    { type: "choice", name: "variant", label: "Variante", options: tabsVariants, labels: { segment: "Segmento", line: "Linea", pill: "Pillola", glass: "Vetro" }, initial: "segment" },
    { type: "choice", name: "size", label: "Misura", options: ["sm", "md", "lg"], initial: "md" },
    { type: "choice", name: "orientation", label: "Direzione", options: ["horizontal", "vertical"], labels: { horizontal: "Orizzontale", vertical: "Verticale" }, initial: "horizontal" },
    { type: "toggle", name: "icons", label: "Icone", initial: false },
  ],
  scene: (values) => values.variant === "glass",
  render: (values) => {
    const icons = flag(values, "icons");
    return (
      <Tabs key={text(values, "orientation")} defaultValue="panoramica" orientation={oneOf(values.orientation, ["horizontal", "vertical"] as const)}>
        <TabsList variant={oneOf(values.variant, tabsVariants)} size={oneOf(values.size, ["sm", "md", "lg"] as const)} aria-label="Sezioni">
          <TabsTrigger value="panoramica">
            {icons && <LayoutGrid />}
            Panoramica
          </TabsTrigger>
          <TabsTrigger value="attivita">
            {icons && <Bell />}
            Attività
          </TabsTrigger>
          <TabsTrigger value="impostazioni">
            {icons && <Settings />}
            Impostazioni
          </TabsTrigger>
        </TabsList>
        <TabsContent value="panoramica" className="px-1 text-muted-foreground">
          I numeri della settimana.
        </TabsContent>
        <TabsContent value="attivita" className="px-1 text-muted-foreground">
          Le ultime modifiche del team.
        </TabsContent>
        <TabsContent value="impostazioni" className="px-1 text-muted-foreground">
          Notifiche, accessi e fatturazione.
        </TabsContent>
      </Tabs>
    );
  },
  code: (values) => {
    const icons = flag(values, "icons");
    const trigger = (value: string, label: string, icon: string) => tag("TabsTrigger", [`value="${value}"`], icons ? [`<${icon} />`, label] : [label]);
    return file(
      { "lucide-react": icons ? ["Bell", "LayoutGrid", "Settings"] : [], [ui("tabs")]: ["Tabs", "TabsContent", "TabsList", "TabsTrigger"] },
      tag(
        "Tabs",
        ['defaultValue="panoramica"', ...props([["orientation", text(values, "orientation"), "horizontal"]])],
        [
          tag(
            "TabsList",
            props([
              ["variant", text(values, "variant"), "segment"],
              ["size", text(values, "size"), "md"],
            ]),
            [trigger("panoramica", "Panoramica", "LayoutGrid"), trigger("attivita", "Attività", "Bell"), trigger("impostazioni", "Impostazioni", "Settings")],
          ),
          tag("TabsContent", ['value="panoramica"'], ["I numeri della settimana."]),
        ],
      ),
    );
  },
};

const segmentedSpec: Spec = {
  id: "segmented-control",
  name: "SegmentedControl",
  item: "segmented-control",
  description: "Scelta tra poche opzioni, con il fondo che segue la voce attiva. Anche in vetro liquido.",
  controls: [
    { type: "choice", name: "size", label: "Misura", options: ["sm", "md", "lg"], initial: "md" },
    { type: "choice", name: "material", label: "Materiale", options: ["solid", "liquid"], labels: { solid: "Pieno", liquid: "Vetro" }, initial: "solid" },
    { type: "toggle", name: "icons", label: "Icone", initial: true },
  ],
  scene: (values) => values.material === "liquid",
  render: (values) => <SegmentedPreview values={values} />,
  code: (values) => {
    const icons = flag(values, "icons");
    return file(
      { "lucide-react": icons ? ["LayoutGrid", "List"] : [], react: ["useState"], [ui("segmented-control")]: ["SegmentedControl", "SegmentedControlItem"] },
      [
        'const [view, setView] = useState("griglia");',
        "",
        tag(
          "SegmentedControl",
          [
            'aria-label="Vista"',
            "value={view}",
            "onValueChange={setView}",
            ...props([
              ["size", text(values, "size"), "md"],
              ["material", text(values, "material"), "solid"],
            ]),
          ],
          [tag("SegmentedControlItem", ['value="griglia"'], icons ? ["<LayoutGrid />", "Griglia"] : ["Griglia"]), tag("SegmentedControlItem", ['value="lista"'], icons ? ["<List />", "Lista"] : ["Lista"])],
        ),
      ].join("\n"),
    );
  },
};

function SegmentedPreview({ values }: { values: Values }) {
  const [view, setView] = useState("griglia");
  const icons = flag(values, "icons");
  return (
    <SegmentedControl aria-label="Vista" value={view} onValueChange={setView} size={oneOf(values.size, ["sm", "md", "lg"] as const)} material={oneOf(values.material, ["solid", "liquid"] as const)}>
      <SegmentedControlItem value="griglia">
        {icons && <LayoutGrid />}
        Griglia
      </SegmentedControlItem>
      <SegmentedControlItem value="lista">
        {icons && <List />}
        Lista
      </SegmentedControlItem>
    </SegmentedControl>
  );
}

const avatarSizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
const avatarStatuses = ["none", "online", "busy", "away"] as const;

const avatarSpec: Spec = {
  id: "avatar",
  name: "Avatar",
  item: "avatar",
  description: "Sei misure, tondo o quadrato, stato di presenza e gruppi con il conteggio di chi resta fuori.",
  controls: [
    { type: "choice", name: "size", label: "Misura", options: avatarSizes, initial: "lg" },
    { type: "choice", name: "shape", label: "Forma", options: ["circle", "square"], labels: { circle: "Tondo", square: "Quadrato" }, initial: "circle" },
    { type: "choice", name: "status", label: "Stato", options: avatarStatuses, labels: { none: "Nessuno", online: "Online", busy: "Occupato", away: "Assente" }, initial: "online" },
    { type: "toggle", name: "group", label: "Gruppo", initial: false },
    { type: "range", name: "max", label: "Massimo visibili", min: 2, max: 6, initial: 3 },
  ],
  render: (values) => {
    const size = oneOf(values.size, avatarSizes);
    const shape = oneOf(values.shape, ["circle", "square"] as const);
    const status = oneOf(values.status, avatarStatuses);
    if (flag(values, "group")) {
      return (
        <AvatarGroup max={count(values, "max")} size={size}>
          {["GR", "ML", "AB", "SC", "LT", "FD", "EP"].map((person) => (
            <Avatar key={person} size={size} shape={shape}>
              <AvatarFallback>{person}</AvatarFallback>
            </Avatar>
          ))}
        </AvatarGroup>
      );
    }
    return (
      <Avatar size={size} shape={shape} className="overflow-visible">
        <AvatarFallback className={shape === "circle" ? "rounded-full" : "rounded-[inherit]"}>GR</AvatarFallback>
        {status !== "none" && <AvatarStatus status={status} />}
      </Avatar>
    );
  },
  code: (values) => {
    const attributes = props([
      ["size", text(values, "size"), "md"],
      ["shape", text(values, "shape"), "circle"],
    ]);
    if (flag(values, "group")) {
      return file(
        { [ui("avatar")]: ["Avatar", "AvatarFallback", "AvatarGroup"] },
        tag("AvatarGroup", [`max={${count(values, "max")}}`, ...props([["size", text(values, "size"), "md"]])], ["{people.map((person) => (", indent(tag("Avatar", ["key={person.id}", ...attributes], [tag("AvatarFallback", [], ["{person.initials}"])])), "))}"]),
      );
    }
    const status = text(values, "status");
    return file(
      { [ui("avatar")]: ["Avatar", "AvatarFallback", ...(status !== "none" ? ["AvatarStatus"] : [])] },
      tag("Avatar", attributes, [tag("AvatarFallback", [], ["GR"]), ...(status !== "none" ? [tag("AvatarStatus", [`status="${status}"`])] : [])]),
    );
  },
};

const tones = ["primary", "success", "warning", "danger"] as const;

const progressSpec: Spec = {
  id: "progress",
  name: "Progress",
  item: "progress",
  description: "Barra in tre misure e quattro colori, anche in vetro, oppure anello con il valore al centro.",
  controls: [
    { type: "choice", name: "kind", label: "Forma", options: ["bar", "ring"], labels: { bar: "Barra", ring: "Anello" }, initial: "bar" },
    { type: "range", name: "value", label: "Valore", min: 0, max: 100, initial: 64 },
    { type: "choice", name: "size", label: "Misura", options: ["sm", "md", "lg"], initial: "md" },
    { type: "choice", name: "tone", label: "Colore", options: tones, initial: "primary" },
    { type: "choice", name: "material", label: "Materiale", options: ["solid", "glass"], labels: { solid: "Pieno", glass: "Vetro" }, initial: "solid" },
    { type: "toggle", name: "label", label: "Etichetta e valore", initial: true },
  ],
  scene: (values) => values.material === "glass" && values.kind !== "ring",
  render: (values) => {
    const tone = oneOf(values.tone, tones);
    const size = oneOf(values.size, ["sm", "md", "lg"] as const);
    if (values.kind === "ring") {
      const pixels = { sm: 48, md: 72, lg: 104 }[size];
      return <ProgressRing value={count(values, "value")} tone={tone} size={pixels} thickness={Math.round(pixels / 11)} label="Obiettivo mensile" />;
    }
    return (
      <Progress value={count(values, "value")} size={size} tone={tone} material={oneOf(values.material, ["solid", "glass"] as const)} aria-label="Spazio usato" className="max-w-sm">
        {flag(values, "label") && (
          <>
            <ProgressLabel>Spazio usato</ProgressLabel>
            <ProgressValue />
          </>
        )}
      </Progress>
    );
  },
  code: (values) => {
    const size = oneOf(values.size, ["sm", "md", "lg"] as const);
    if (values.kind === "ring") {
      const pixels = { sm: 48, md: 72, lg: 104 }[size];
      return file(
        { [ui("progress")]: ["ProgressRing"] },
        tag("ProgressRing", [`value={${count(values, "value")}}`, ...props([["tone", text(values, "tone"), "primary"]]), `size={${pixels}}`, `thickness={${Math.round(pixels / 11)}}`, 'label="Obiettivo mensile"']),
      );
    }
    const label = flag(values, "label");
    return file(
      { [ui("progress")]: ["Progress", ...(label ? ["ProgressLabel", "ProgressValue"] : [])] },
      tag(
        "Progress",
        [
          `value={${count(values, "value")}}`,
          ...props([
            ["size", size, "md"],
            ["tone", text(values, "tone"), "primary"],
            ["material", text(values, "material"), "solid"],
          ]),
          ...(label ? [] : ['aria-label="Spazio usato"']),
        ],
        label ? [tag("ProgressLabel", [], ["Spazio usato"]), "<ProgressValue />"] : [],
      ),
    );
  },
};

const alertTones = ["info", "neutral", "success", "warning", "danger"] as const;
const alertAppearances = ["soft", "outline", "solid"] as const;

const alertSpec: Spec = {
  id: "alert",
  name: "Alert",
  item: "alert",
  description: "Cinque toni in versione tenue, contorno o piena, con titolo, azioni e chiusura.",
  controls: [
    { type: "choice", name: "tone", label: "Tono", options: alertTones, initial: "info" },
    { type: "choice", name: "appearance", label: "Aspetto", options: alertAppearances, labels: { soft: "Tenue", outline: "Contorno", solid: "Pieno" }, initial: "soft" },
    { type: "text", name: "title", label: "Titolo", initial: "Nuova versione disponibile" },
    { type: "text", name: "description", label: "Testo", initial: "Aggiorna per avere l'esportazione in PDF." },
    { type: "toggle", name: "icon", label: "Icona", initial: true },
    { type: "toggle", name: "actions", label: "Azioni", initial: false },
    { type: "toggle", name: "closable", label: "Si può chiudere", initial: false },
  ],
  render: (values) => (
    <Alert
      tone={oneOf(values.tone, alertTones)}
      appearance={oneOf(values.appearance, alertAppearances)}
      icon={flag(values, "icon") ? undefined : false}
      onClose={flag(values, "closable") ? () => undefined : undefined}
      className="max-w-lg"
    >
      <AlertTitle>{text(values, "title")}</AlertTitle>
      <AlertDescription>{text(values, "description")}</AlertDescription>
      {flag(values, "actions") && (
        <AlertActions>
          <Button size="sm">
            <Download />
            Aggiorna
          </Button>
          <Button size="sm" variant="ghost">
            Più tardi
          </Button>
        </AlertActions>
      )}
    </Alert>
  ),
  code: (values) => {
    const actions = flag(values, "actions");
    return file(
      { "lucide-react": actions ? ["Download"] : [], [ui("alert")]: ["Alert", "AlertDescription", "AlertTitle", ...(actions ? ["AlertActions"] : [])], [ui("button")]: actions ? ["Button"] : [] },
      tag(
        "Alert",
        [
          ...props([
            ["tone", text(values, "tone"), "info"],
            ["appearance", text(values, "appearance"), "soft"],
          ]),
          ...(flag(values, "icon") ? [] : ["icon={false}"]),
          ...(flag(values, "closable") ? ["onClose={() => setOpen(false)}"] : []),
        ],
        [
          tag("AlertTitle", [], [text(values, "title")]),
          tag("AlertDescription", [], [text(values, "description")]),
          ...(actions ? [tag("AlertActions", [], [tag("Button", ['size="sm"'], ["<Download />", "Aggiorna"]), tag("Button", ['size="sm"', 'variant="ghost"'], ["Più tardi"])])] : []),
        ],
      ),
    );
  },
};

const sides = ["top", "right", "bottom", "left"] as const;

const tooltipSpec: Spec = {
  id: "tooltip",
  name: "Tooltip",
  item: "tooltip",
  description: "Etichetta breve che nasce dal bottone, sui quattro lati, piena o in vetro.",
  controls: [
    { type: "choice", name: "side", label: "Lato", options: sides, labels: { top: "Sopra", right: "Destra", bottom: "Sotto", left: "Sinistra" }, initial: "top" },
    { type: "text", name: "label", label: "Testo", initial: "Scarica il report" },
    { type: "choice", name: "material", label: "Materiale", options: ["solid", "glass"], labels: { solid: "Pieno", glass: "Vetro" }, initial: "solid" },
    { type: "toggle", name: "open", label: "Sempre visibile", initial: true },
  ],
  scene: (values) => values.material === "glass",
  render: (values) => (
    <TooltipProvider>
      <Tooltip open={flag(values, "open") ? true : undefined}>
        <TooltipTrigger render={<Button variant="outline" size="icon" aria-label={text(values, "label")} />}>
          <Download />
        </TooltipTrigger>
        <TooltipContent side={oneOf(values.side, sides)} material={oneOf(values.material, ["solid", "glass"] as const)}>
          {text(values, "label")}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
  code: (values) =>
    file(
      { "lucide-react": ["Download"], [ui("button")]: ["Button"], [ui("tooltip")]: ["Tooltip", "TooltipContent", "TooltipTrigger"] },
      tag(
        "Tooltip",
        [],
        [
          tag("TooltipTrigger", [`render={<Button variant="outline" size="icon" aria-label="${text(values, "label")}" />}`], ["<Download />"]),
          tag(
            "TooltipContent",
            props([
              ["side", text(values, "side"), "top"],
              ["material", text(values, "material"), "solid"],
            ]),
            [text(values, "label")],
          ),
        ],
      ),
    ),
};

export const specs: ReadonlyArray<Spec> = [
  buttonSpec,
  badgeSpec,
  inputSpec,
  inputGroupSpec,
  selectSpec,
  switchSpec,
  choiceSpec,
  cardSpec,
  tabsSpec,
  segmentedSpec,
  avatarSpec,
  progressSpec,
  alertSpec,
  tooltipSpec,
];

export function initialValues(spec: Spec): Values {
  return Object.fromEntries(spec.controls.map((control) => [control.name, control.initial]));
}
