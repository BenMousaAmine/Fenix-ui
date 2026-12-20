"use client";

import { useState, type ReactNode } from "react";
import { ArrowRight, Plus, Settings, Trash2 } from "lucide-react";
import { DocsShell } from "@/components/docs/docs-shell";
import { DocSection, DocTitle, Inline, TextLink } from "@/components/docs/prose";
import { useLook } from "@/components/look/look-provider";
import { CodeBlock } from "@/components/site/copy";
import { Button } from "@/components/ui/button";
import { addCommand } from "@/lib/library";
import { cn } from "@/lib/utils";

const sections = [
  { id: "variants", title: "Variants" },
  { id: "sizes", title: "Sizes and icons" },
  { id: "loading", title: "Loading" },
  { id: "glass", title: "Glass" },
  { id: "props", title: "Props" },
];

const savingTime = 1600;

const props = [
  { name: "variant", type: "primary, soft, secondary, outline, ghost, destructive, destructive-soft, glass, link", start: "primary", text: "How much the button stands out." },
  { name: "size", type: "xs, sm, md, lg, xl, icon-xs, icon-sm, icon, icon-lg", start: "md", text: "Height and padding. The icon sizes are square." },
  { name: "shape", type: "default, pill", start: "default", text: "A pill rounds the ends fully." },
  { name: "block", type: "boolean", start: "false", text: "Fills the width of its container." },
  { name: "loading", type: "boolean", start: "false", text: "Shows a spinner in place of the label and ignores presses. The width does not change." },
];

function Stage({ children, className, wallpaper }: { children: ReactNode; className?: string; wallpaper?: string }) {
  return (
    <div className={cn("flex min-h-44 flex-wrap items-center justify-center gap-3 rounded-2xl border border-border bg-card p-6", className)} style={wallpaper ? { background: `var(--lg-wallpaper-${wallpaper})` } : undefined}>
      {children}
    </div>
  );
}

function SaveButton() {
  const [saving, setSaving] = useState(false);

  function save() {
    setSaving(true);
    window.setTimeout(() => setSaving(false), savingTime);
  }

  return (
    <Button loading={saving} onClick={save}>
      Save changes
    </Button>
  );
}

function PropsTable() {
  return (
    <ul>
      {props.map((prop) => (
        <li key={prop.name} className="border-t border-border py-4">
          <p className="flex flex-wrap items-baseline gap-x-3">
            <code className="font-mono text-body font-semibold">{prop.name}</code>
            <span className="text-footnote text-muted-foreground">starts as {prop.start}</span>
          </p>
          <p className="mt-1 text-body">{prop.text}</p>
          <p className="mt-1 font-mono text-footnote text-muted-foreground">{prop.type}</p>
        </li>
      ))}
    </ul>
  );
}

export function ButtonPage() {
  const { look } = useLook();
  return (
    <DocsShell route="button" sections={sections}>
      <DocTitle title="Button">One action, said clearly. Nine levels of emphasis, with loading built in.</DocTitle>
      <div className="mt-8 flex flex-col gap-4">
        <Stage className="min-h-60">
          <Button size="lg">Send invoice</Button>
          <Button size="lg" variant="outline">
            Save draft
          </Button>
        </Stage>
        <CodeBlock label="Add it" code={addCommand("button")} />
        <CodeBlock label="Use it" code={`import { Button } from "@/components/ui/button";\n\n<Button size="lg">Send invoice</Button>`} />
      </div>
      <DocSection id="variants" title="Variants">
        <p>Use primary once per view. The others step back from it.</p>
        <Stage>
          <Button>Save</Button>
          <Button variant="soft">Share</Button>
          <Button variant="secondary">Cancel</Button>
          <Button variant="outline">Export</Button>
          <Button variant="ghost">Details</Button>
          <Button variant="destructive">
            <Trash2 aria-hidden="true" />
            Delete
          </Button>
          <Button variant="destructive-soft">Remove</Button>
          <Button variant="link">Learn more</Button>
        </Stage>
        <CodeBlock code={`<Button variant="outline">Export</Button>`} />
      </DocSection>
      <DocSection id="sizes" title="Sizes and icons">
        <p>
          An icon goes before or after the label and sizes itself. A button with only an icon needs an <Inline>aria-label</Inline>.
        </p>
        <Stage>
          <Button size="sm">Small</Button>
          <Button>Medium</Button>
          <Button size="lg">
            Continue
            <ArrowRight aria-hidden="true" />
          </Button>
          <Button variant="outline" size="icon" aria-label="Settings">
            <Settings aria-hidden="true" />
          </Button>
        </Stage>
        <CodeBlock code={`<Button variant="outline" size="icon" aria-label="Settings">\n  <Settings aria-hidden="true" />\n</Button>`} />
      </DocSection>
      <DocSection id="loading" title="Loading">
        <p>Put the wait on the button that was pressed, not over the page. It keeps its width and its focus.</p>
        <Stage>
          <SaveButton />
          <Button variant="outline" disabled>
            Not available
          </Button>
        </Stage>
        <CodeBlock code={`<Button loading={saving} onClick={save}>\n  Save changes\n</Button>`} />
      </DocSection>
      <DocSection id="glass" title="Glass">
        <p>
          For buttons that float over pictures. It needs the <TextLink href="#docs-liquid-glass">lens filter</TextLink> to bend what is behind.
        </p>
        <Stage wallpaper={look.wallpaper}>
          <Button variant="glass" shape="pill">
            Cancel
          </Button>
          <Button variant="glass" shape="pill" size="icon" aria-label="Add">
            <Plus aria-hidden="true" />
          </Button>
        </Stage>
        <CodeBlock code={`<Button variant="glass" shape="pill">Cancel</Button>`} />
      </DocSection>
      <DocSection id="props" title="Props">
        <PropsTable />
        <p>
          Everything else goes to the <TextLink href="https://base-ui.com/react/components/button">Base UI button</TextLink>.
        </p>
      </DocSection>
    </DocsShell>
  );
}
