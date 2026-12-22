"use client";

import { useRef, type KeyboardEvent, type ReactNode } from "react";
import { AlignCenter, AlignLeft, AlignRight, Bold, Italic, Link2, List, Sparkles, Strikethrough, Underline } from "lucide-react";
import { cn } from "@/lib/utils";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";

export type GlassTextMark = "bold" | "italic" | "underline" | "strike";

export type GlassTextAlign = "left" | "center" | "right";

export type GlassFormat = {
  marks: ReadonlyArray<GlassTextMark>;
  align: GlassTextAlign;
  list: boolean;
};

type GlassFormatToolbarProps = {
  value: GlassFormat;
  onValueChange: (value: GlassFormat) => void;
  onLink?: () => void;
  onAssist?: () => void;
  className?: string;
};

const marks: ReadonlyArray<{ id: GlassTextMark; label: string; icon: ReactNode }> = [
  { id: "bold", label: "Bold", icon: <Bold /> },
  { id: "italic", label: "Italic", icon: <Italic /> },
  { id: "underline", label: "Underline", icon: <Underline /> },
  { id: "strike", label: "Strikethrough", icon: <Strikethrough /> },
];

const aligns: ReadonlyArray<{ id: GlassTextAlign; label: string; icon: ReactNode }> = [
  { id: "left", label: "Align left", icon: <AlignLeft /> },
  { id: "center", label: "Align center", icon: <AlignCenter /> },
  { id: "right", label: "Align right", icon: <AlignRight /> },
];

const itemClass =
  "fenix-press flex size-9 shrink-0 items-center justify-center rounded-full outline-none transition-[scale,background-color,color] hover:bg-white/30 focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-foreground aria-pressed:text-background dark:hover:bg-white/10 [&_svg]:size-4.5";

function Divider() {
  return <span aria-hidden="true" className="mx-0.5 h-5 w-px shrink-0 bg-foreground/15" />;
}

function GlassFormatToolbar({ value, onValueChange, onLink, onAssist, className }: GlassFormatToolbarProps) {
  const ref = useRef<HTMLDivElement>(null);

  const toggleMark = (mark: GlassTextMark) => onValueChange({ ...value, marks: value.marks.includes(mark) ? value.marks.filter((item) => item !== mark) : [...value.marks, mark] });

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    const buttons = Array.from(ref.current?.querySelectorAll<HTMLButtonElement>("button") ?? []);
    const index = buttons.findIndex((button) => button === document.activeElement);
    if (index < 0) return;
    event.preventDefault();
    const last = buttons.length - 1;
    const target = event.key === "Home" ? 0 : event.key === "End" ? last : event.key === "ArrowRight" ? (index === last ? 0 : index + 1) : index === 0 ? last : index - 1;
    buttons[target]?.focus();
  };

  return (
    <GlassSurface radius={26} optics={{ thickness: 20, bevel: 18, frost: 3, tint: 0.2 }} className={cn("inline-flex max-w-full", className)}>
      <div ref={ref} role="toolbar" aria-label="Text formatting" onKeyDown={onKeyDown} className="flex items-center gap-0.5 overflow-x-auto p-1.5 [scrollbar-width:none]">
        {marks.map((mark) => (
          <button key={mark.id} type="button" aria-label={mark.label} title={mark.label} aria-pressed={value.marks.includes(mark.id)} onClick={() => toggleMark(mark.id)} className={itemClass}>
            {mark.icon}
          </button>
        ))}
        <Divider />
        {aligns.map((align) => (
          <button key={align.id} type="button" aria-label={align.label} title={align.label} aria-pressed={value.align === align.id} onClick={() => onValueChange({ ...value, align: align.id })} className={itemClass}>
            {align.icon}
          </button>
        ))}
        <button type="button" aria-label="Bulleted list" title="Bulleted list" aria-pressed={value.list} onClick={() => onValueChange({ ...value, list: !value.list })} className={itemClass}>
          <List />
        </button>
        <Divider />
        <button type="button" aria-label="Add link" title="Add link" onClick={onLink} className={itemClass}>
          <Link2 />
        </button>
        <button
          type="button"
          onClick={onAssist}
          className="fenix-press ml-0.5 inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-primary px-3.5 text-footnote font-medium text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.35)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-4"
        >
          <Sparkles aria-hidden="true" />
          Rewrite
        </button>
      </div>
    </GlassSurface>
  );
}

export { GlassFormatToolbar };
