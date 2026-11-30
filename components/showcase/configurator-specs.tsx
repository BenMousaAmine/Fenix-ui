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
  description: "Eight variants, five sizes, pill shape, icons, loading and full width.",
  controls: [
    { type: "choice", name: "variant", label: "Variant", options: buttonVariants, initial: "primary" },
    { type: "choice", name: "size", label: "Size", options: buttonSizes, initial: "md" },
    { type: "choice", name: "shape", label: "Shape", options: ["default", "pill"], labels: { default: "Default", pill: "Pill" }, initial: "default" },
    { type: "choice", name: "icon", label: "Icon", options: buttonIcons, labels: { none: "None", start: "Start", end: "End", only: "Icon only" }, initial: "none" },
    { type: "text", name: "label", label: "Text", initial: "Save changes" },
    { type: "toggle", name: "loading", label: "Loading", initial: false },
    { type: "toggle", name: "disabled", label: "Disabled", initial: false },
    { type: "toggle", name: "block", label: "Full width", initial: false },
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
  description: "Seven tones in soft, solid, outline or glass, three sizes and two shapes.",
  controls: [
    { type: "choice", name: "variant", label: "Tone", options: badgeVariants, initial: "info" },
    { type: "choice", name: "appearance", label: "Appearance", options: badgeAppearances, labels: { soft: "Soft", solid: "Solid", outline: "Outline", glass: "Glass" }, initial: "soft" },
    { type: "choice", name: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
    { type: "choice", name: "shape", label: "Shape", options: ["pill", "square"], labels: { pill: "Pill", square: "Square" }, initial: "pill" },
    { type: "toggle", name: "dot", label: "Dot", initial: true },
    { type: "text", name: "label", label: "Text", initial: "Active" },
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
  description: "Three sizes, filled or glass, error and disabled states. With Field you get a linked label and hint.",
  controls: [
    { type: "choice", name: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
    { type: "choice", name: "appearance", label: "Appearance", options: ["default", "filled", "glass"], labels: { default: "Bordered", filled: "Filled", glass: "Glass" }, initial: "default" },
    { type: "text", name: "placeholder", label: "Placeholder", initial: "name@company.com" },
    { type: "toggle", name: "field", label: "With label and hint", initial: true },
    { type: "toggle", name: "invalid", label: "Error", initial: false },
    { type: "toggle", name: "disabled", label: "Disabled", initial: false },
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
        <FieldLabel>Work email</FieldLabel>
        {input}
        <FieldDescription>{flag(values, "invalid") ? "Check the address: the domain is missing." : "We only use it for notifications."}</FieldDescription>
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
      tag("Field", [], [tag("FieldLabel", [], ["Work email"]), input, tag("FieldDescription", [], ["We only use it for notifications."])]),
    );
  },
};

const groupStarts = ["none", "icon", "text"] as const;
const groupEnds = ["none", "text", "button", "kbd"] as const;

const inputGroupSpec: Spec = {
  id: "input-group",
  name: "InputGroup",
  item: "input-group",
  description: "Icons, text and buttons inside the field, with one border and one focus ring.",
  controls: [
    { type: "choice", name: "start", label: "Start", options: groupStarts, labels: { none: "None", icon: "Icon", text: "Text" }, initial: "icon" },
    { type: "choice", name: "end", label: "End", options: groupEnds, labels: { none: "None", text: "Text", button: "Button", kbd: "Key" }, initial: "kbd" },
    { type: "choice", name: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
    { type: "choice", name: "appearance", label: "Appearance", options: ["default", "filled", "glass"], labels: { default: "Bordered", filled: "Filled", glass: "Glass" }, initial: "default" },
    { type: "text", name: "placeholder", label: "Placeholder", initial: "Search the workspace" },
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
        <InputGroupInput placeholder={text(values, "placeholder")} aria-label={text(values, "placeholder") || "Field"} />
        {end === "text" && (
          <InputGroupAddon variant="text" align="end">
            .com
          </InputGroupAddon>
        )}
        {end === "button" && (
          <InputGroupAddon align="end">
            <InputGroupButton size="xs" variant="soft">
              Go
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
      ...(end === "text" ? [tag("InputGroupAddon", ['variant="text"', 'align="end"'], [".com"])] : []),
      ...(end === "button" ? [tag("InputGroupAddon", ['align="end"'], [tag("InputGroupButton", ['size="xs"', 'variant="soft"'], ["Go"])])] : []),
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
  { value: "new-york", label: "New York" },
  { value: "san-francisco", label: "San Francisco" },
  { value: "chicago", label: "Chicago" },
  { value: "miami", label: "Miami" },
];

const selectSpec: Spec = {
  id: "select",
  name: "Select",
  item: "select",
  description: "A frosted glass list that grows from the field, with keyboard search.",
  controls: [
    { type: "choice", name: "size", label: "Size", options: ["sm", "md"], initial: "md" },
    { type: "toggle", name: "placeholder", label: "No initial value", initial: false },
    { type: "toggle", name: "disabled", label: "Disabled", initial: false },
  ],
  render: (values) => (
    <Select key={String(flag(values, "placeholder"))} items={cities} defaultValue={flag(values, "placeholder") ? null : "new-york"} disabled={flag(values, "disabled")}>
      <SelectTrigger size={oneOf(values.size, ["sm", "md"] as const)} aria-label="Office">
        <SelectValue placeholder="Choose an office" />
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
        '  { value: "new-york", label: "New York" },',
        '  { value: "san-francisco", label: "San Francisco" },',
        "];",
        "",
        tag(
          "Select",
          ["items={cities}", ...(flag(values, "placeholder") ? [] : ['defaultValue="new-york"']), ...props([["disabled", flag(values, "disabled"), false]])],
          [
            tag("SelectTrigger", props([["size", text(values, "size"), "md"]]), [tag("SelectValue", ['placeholder="Choose an office"'])]),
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
  description: "Three sizes, solid or glass, with the thumb sliding on the micro spring.",
  controls: [
    { type: "choice", name: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
    { type: "choice", name: "material", label: "Material", options: ["solid", "glass"], labels: { solid: "Solid", glass: "Glass" }, initial: "solid" },
    { type: "toggle", name: "checked", label: "On by default", initial: true },
    { type: "toggle", name: "disabled", label: "Disabled", initial: false },
    { type: "text", name: "label", label: "Label", initial: "Push notifications" },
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
  { value: "base", label: "Base", description: "Up to 3 projects", aside: "$0" },
  { value: "pro", label: "Pro", description: "Unlimited projects", aside: "$19" },
  { value: "team", label: "Team", description: "Roles and SSO", aside: "$49" },
];

const choiceSpec: Spec = {
  id: "choice-card",
  name: "ChoiceCard",
  item: "choice-card",
  description: "Selectable cards that work like radios or checkboxes, for plans, shipping and options.",
  controls: [
    { type: "choice", name: "kind", label: "Type", options: ["radio", "checkbox"], labels: { radio: "Single choice", checkbox: "Multiple choice" }, initial: "radio" },
    { type: "choice", name: "indicator", label: "Indicator", options: ["end", "start", "none"], labels: { end: "End", start: "Start", none: "None" }, initial: "end" },
    { type: "choice", name: "columns", label: "Columns", options: ["1", "2", "3"], initial: "3" },
    { type: "toggle", name: "icon", label: "Icon", initial: true },
    { type: "toggle", name: "aside", label: "Price on the side", initial: true },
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
      <RadioCardGroup aria-label="Plan" defaultValue="pro" className={`w-full ${columns}`}>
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
      'description="Unlimited projects"',
      ...(flag(values, "aside") ? ['aside="$19"'] : []),
      ...(flag(values, "icon") ? ["icon={<Zap />}"] : []),
      ...props([["indicator", text(values, "indicator"), "end"]]),
    ]);
    const grid = cols === "1" ? "grid gap-3" : `grid gap-3 sm:grid-cols-${cols}`;
    const body = checkbox ? tag("div", [`className="${grid}"`], [card]) : tag("RadioCardGroup", ['aria-label="Plan"', 'defaultValue="pro"', ...(cols === "1" ? [] : [`className="sm:grid-cols-${cols}"`])], [card]);
    return file({ "lucide-react": flag(values, "icon") ? ["Zap"] : [], [ui("choice-card")]: checkbox ? ["CheckboxCard"] : ["RadioCard", "RadioCardGroup"] }, body);
  },
};

const cardMaterials = ["solid", "tinted", "frosted-thin", "frosted-regular", "frosted-thick", "liquid-regular", "liquid-clear"] as const;
const cardVariants = ["default", "outline", "elevated", "dashed"] as const;

const cardSpec: Spec = {
  id: "card",
  name: "Card",
  item: "card",
  description: "Four variants and seven materials, from solid to liquid glass.",
  controls: [
    { type: "choice", name: "variant", label: "Variant", options: cardVariants, labels: { default: "Default", outline: "Outline", elevated: "Elevated", dashed: "Dashed" }, initial: "default" },
    { type: "choice", name: "material", label: "Material", options: cardMaterials, initial: "solid" },
    { type: "toggle", name: "interactive", label: "Lifts on hover", initial: false },
    { type: "toggle", name: "footer", label: "With actions", initial: true },
  ],
  scene: (values) => values.material !== "solid",
  render: (values) => (
    <Card variant={oneOf(values.variant, cardVariants)} material={oneOf(values.material, cardMaterials)} interactive={flag(values, "interactive")} className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Pro plan</CardTitle>
        <CardDescription>Unlimited projects and advanced analytics.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-display-sm tabular-nums tracking-tight">$19</p>
      </CardContent>
      {flag(values, "footer") && (
        <CardFooter>
          <Button size="sm">Choose Pro</Button>
          <Button size="sm" variant="ghost">
            Details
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
          tag("CardHeader", [], [tag("CardTitle", [], ["Pro plan"]), tag("CardDescription", [], ["Unlimited projects and advanced analytics."])]),
          tag("CardContent", [], ["$19"]),
          ...(flag(values, "footer") ? [tag("CardFooter", [], [tag("Button", ['size="sm"'], ["Choose Pro"]), tag("Button", ['size="sm"', 'variant="ghost"'], ["Details"])])] : []),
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
  description: "Segment, line, pill or glass, three sizes, horizontal or vertical. The indicator slides between items.",
  controls: [
    { type: "choice", name: "variant", label: "Variant", options: tabsVariants, labels: { segment: "Segment", line: "Line", pill: "Pill", glass: "Glass" }, initial: "segment" },
    { type: "choice", name: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
    { type: "choice", name: "orientation", label: "Orientation", options: ["horizontal", "vertical"], labels: { horizontal: "Horizontal", vertical: "Vertical" }, initial: "horizontal" },
    { type: "toggle", name: "icons", label: "Icons", initial: false },
  ],
  scene: (values) => values.variant === "glass",
  render: (values) => {
    const icons = flag(values, "icons");
    return (
      <Tabs key={text(values, "orientation")} defaultValue="overview" orientation={oneOf(values.orientation, ["horizontal", "vertical"] as const)}>
        <TabsList variant={oneOf(values.variant, tabsVariants)} size={oneOf(values.size, ["sm", "md", "lg"] as const)} aria-label="Sections">
          <TabsTrigger value="overview">
            {icons && <LayoutGrid />}
            Overview
          </TabsTrigger>
          <TabsTrigger value="activity">
            {icons && <Bell />}
            Activity
          </TabsTrigger>
          <TabsTrigger value="settings">
            {icons && <Settings />}
            Settings
          </TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="px-1 text-muted-foreground">
          This week's numbers.
        </TabsContent>
        <TabsContent value="activity" className="px-1 text-muted-foreground">
          The team's latest changes.
        </TabsContent>
        <TabsContent value="settings" className="px-1 text-muted-foreground">
          Notifications, access and billing.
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
        ['defaultValue="overview"', ...props([["orientation", text(values, "orientation"), "horizontal"]])],
        [
          tag(
            "TabsList",
            props([
              ["variant", text(values, "variant"), "segment"],
              ["size", text(values, "size"), "md"],
            ]),
            [trigger("overview", "Overview", "LayoutGrid"), trigger("activity", "Activity", "Bell"), trigger("settings", "Settings", "Settings")],
          ),
          tag("TabsContent", ['value="overview"'], ["This week's numbers."]),
        ],
      ),
    );
  },
};

const segmentedSpec: Spec = {
  id: "segmented-control",
  name: "SegmentedControl",
  item: "segmented-control",
  description: "A choice between a few options, with a background that follows the active item. Also in liquid glass.",
  controls: [
    { type: "choice", name: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
    { type: "choice", name: "material", label: "Material", options: ["solid", "liquid"], labels: { solid: "Solid", liquid: "Glass" }, initial: "solid" },
    { type: "toggle", name: "icons", label: "Icons", initial: true },
  ],
  scene: (values) => values.material === "liquid",
  render: (values) => <SegmentedPreview values={values} />,
  code: (values) => {
    const icons = flag(values, "icons");
    return file(
      { "lucide-react": icons ? ["LayoutGrid", "List"] : [], react: ["useState"], [ui("segmented-control")]: ["SegmentedControl", "SegmentedControlItem"] },
      [
        'const [view, setView] = useState("grid");',
        "",
        tag(
          "SegmentedControl",
          [
            'aria-label="View"',
            "value={view}",
            "onValueChange={setView}",
            ...props([
              ["size", text(values, "size"), "md"],
              ["material", text(values, "material"), "solid"],
            ]),
          ],
          [tag("SegmentedControlItem", ['value="grid"'], icons ? ["<LayoutGrid />", "Grid"] : ["Grid"]), tag("SegmentedControlItem", ['value="list"'], icons ? ["<List />", "List"] : ["List"])],
        ),
      ].join("\n"),
    );
  },
};

function SegmentedPreview({ values }: { values: Values }) {
  const [view, setView] = useState("grid");
  const icons = flag(values, "icons");
  return (
    <SegmentedControl aria-label="View" value={view} onValueChange={setView} size={oneOf(values.size, ["sm", "md", "lg"] as const)} material={oneOf(values.material, ["solid", "liquid"] as const)}>
      <SegmentedControlItem value="grid">
        {icons && <LayoutGrid />}
        Grid
      </SegmentedControlItem>
      <SegmentedControlItem value="list">
        {icons && <List />}
        List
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
  description: "Six sizes, circle or square, presence status and groups with a count of who is left out.",
  controls: [
    { type: "choice", name: "size", label: "Size", options: avatarSizes, initial: "lg" },
    { type: "choice", name: "shape", label: "Shape", options: ["circle", "square"], labels: { circle: "Circle", square: "Square" }, initial: "circle" },
    { type: "choice", name: "status", label: "Status", options: avatarStatuses, labels: { none: "None", online: "Online", busy: "Busy", away: "Away" }, initial: "online" },
    { type: "toggle", name: "group", label: "Group", initial: false },
    { type: "range", name: "max", label: "Max visible", min: 2, max: 6, initial: 3 },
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
  description: "A bar in three sizes and four colors, also in glass, or a ring with the value in the middle.",
  controls: [
    { type: "choice", name: "kind", label: "Shape", options: ["bar", "ring"], labels: { bar: "Bar", ring: "Ring" }, initial: "bar" },
    { type: "range", name: "value", label: "Value", min: 0, max: 100, initial: 64 },
    { type: "choice", name: "size", label: "Size", options: ["sm", "md", "lg"], initial: "md" },
    { type: "choice", name: "tone", label: "Color", options: tones, initial: "primary" },
    { type: "choice", name: "material", label: "Material", options: ["solid", "glass"], labels: { solid: "Solid", glass: "Glass" }, initial: "solid" },
    { type: "toggle", name: "label", label: "Label and value", initial: true },
  ],
  scene: (values) => values.material === "glass" && values.kind !== "ring",
  render: (values) => {
    const tone = oneOf(values.tone, tones);
    const size = oneOf(values.size, ["sm", "md", "lg"] as const);
    if (values.kind === "ring") {
      const pixels = { sm: 48, md: 72, lg: 104 }[size];
      return <ProgressRing value={count(values, "value")} tone={tone} size={pixels} thickness={Math.round(pixels / 11)} label="Monthly goal" />;
    }
    return (
      <Progress value={count(values, "value")} size={size} tone={tone} material={oneOf(values.material, ["solid", "glass"] as const)} aria-label="Storage used" className="max-w-sm">
        {flag(values, "label") && (
          <>
            <ProgressLabel>Storage used</ProgressLabel>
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
        tag("ProgressRing", [`value={${count(values, "value")}}`, ...props([["tone", text(values, "tone"), "primary"]]), `size={${pixels}}`, `thickness={${Math.round(pixels / 11)}}`, 'label="Monthly goal"']),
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
          ...(label ? [] : ['aria-label="Storage used"']),
        ],
        label ? [tag("ProgressLabel", [], ["Storage used"]), "<ProgressValue />"] : [],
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
  description: "Five tones in soft, outline or solid, with a title, actions and a close button.",
  controls: [
    { type: "choice", name: "tone", label: "Tone", options: alertTones, initial: "info" },
    { type: "choice", name: "appearance", label: "Appearance", options: alertAppearances, labels: { soft: "Soft", outline: "Outline", solid: "Solid" }, initial: "soft" },
    { type: "text", name: "title", label: "Title", initial: "New version available" },
    { type: "text", name: "description", label: "Text", initial: "Update to get PDF export." },
    { type: "toggle", name: "icon", label: "Icon", initial: true },
    { type: "toggle", name: "actions", label: "Actions", initial: false },
    { type: "toggle", name: "closable", label: "Closable", initial: false },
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
            Update
          </Button>
          <Button size="sm" variant="ghost">
            Later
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
          ...(actions ? [tag("AlertActions", [], [tag("Button", ['size="sm"'], ["<Download />", "Update"]), tag("Button", ['size="sm"', 'variant="ghost"'], ["Later"])])] : []),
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
  description: "A short label that grows from the button, on all four sides, solid or glass.",
  controls: [
    { type: "choice", name: "side", label: "Side", options: sides, labels: { top: "Top", right: "Right", bottom: "Bottom", left: "Left" }, initial: "top" },
    { type: "text", name: "label", label: "Text", initial: "Download report" },
    { type: "choice", name: "material", label: "Material", options: ["solid", "glass"], labels: { solid: "Solid", glass: "Glass" }, initial: "solid" },
    { type: "toggle", name: "open", label: "Always visible", initial: true },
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
