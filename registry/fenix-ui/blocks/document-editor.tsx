"use client";

import { Suspense, useEffect, useId, useMemo, useState, type ReactNode } from "react";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import Placeholder from "@tiptap/extension-placeholder";
import StarterKit from "@tiptap/starter-kit";
import { Bold, Check, Code, Heading1, Heading2, Heading3, Italic, List, ListOrdered, Loader2, Minus, Quote, Redo2, SquareCode, Strikethrough, Underline, Undo2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@/registry/fenix-ui/ui/toolbar";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/fenix-ui/ui/tooltip";

type DocumentEditorProps = {
  initialTitle?: string;
  initialContent?: string;
  placeholder?: string;
  onSave?: (document: { title: string; html: string }) => Promise<void> | void;
  className?: string;
};

const defaultContent = `<h2>Quarterly goals</h2><p>This document collects the team's priorities for the next three months. <strong>Comment right here</strong> if something doesn't add up.</p><ul><li><p>Bring the conversion rate to 4%</p></li><li><p>Launch the inventory module</p></li><li><p>Cut support response times below 10 minutes</p></li></ul><blockquote><p>Fewer things, done better.</p></blockquote><p>Next update: Monday.</p>`;

function ToolButton({ label, shortcut, active, disabled, onClick, children }: { label: string; shortcut?: string; active?: boolean; disabled?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger render={<ToolbarButton aria-label={label} aria-pressed={active} disabled={disabled} onClick={onClick} className="aria-pressed:bg-accent aria-pressed:text-foreground" />}>{children}</TooltipTrigger>
      <TooltipContent>
        {label}
        {shortcut && <span className="ml-2 text-muted-foreground">{shortcut}</span>}
      </TooltipContent>
    </Tooltip>
  );
}

function EditorToolbar({ editor }: { editor: Editor }) {
  const state = useEditorState({
    editor,
    selector: ({ editor: current }) => ({
      bold: current.isActive("bold"),
      italic: current.isActive("italic"),
      underline: current.isActive("underline"),
      strike: current.isActive("strike"),
      code: current.isActive("code"),
      h1: current.isActive("heading", { level: 1 }),
      h2: current.isActive("heading", { level: 2 }),
      h3: current.isActive("heading", { level: 3 }),
      bullet: current.isActive("bulletList"),
      ordered: current.isActive("orderedList"),
      quote: current.isActive("blockquote"),
      codeBlock: current.isActive("codeBlock"),
      canUndo: current.can().undo(),
      canRedo: current.can().redo(),
    }),
  });
  const chain = () => editor.chain().focus();
  return (
    <Toolbar aria-label="Formatting" className="flex-wrap">
      <ToolbarGroup>
        <ToolButton label="Undo" shortcut="⌘Z" disabled={!state.canUndo} onClick={() => chain().undo().run()}>
          <Undo2 />
        </ToolButton>
        <ToolButton label="Redo" shortcut="⇧⌘Z" disabled={!state.canRedo} onClick={() => chain().redo().run()}>
          <Redo2 />
        </ToolButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolButton label="Heading 1" active={state.h1} onClick={() => chain().toggleHeading({ level: 1 }).run()}>
          <Heading1 />
        </ToolButton>
        <ToolButton label="Heading 2" active={state.h2} onClick={() => chain().toggleHeading({ level: 2 }).run()}>
          <Heading2 />
        </ToolButton>
        <ToolButton label="Heading 3" active={state.h3} onClick={() => chain().toggleHeading({ level: 3 }).run()}>
          <Heading3 />
        </ToolButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolButton label="Bold" shortcut="⌘B" active={state.bold} onClick={() => chain().toggleBold().run()}>
          <Bold />
        </ToolButton>
        <ToolButton label="Italic" shortcut="⌘I" active={state.italic} onClick={() => chain().toggleItalic().run()}>
          <Italic />
        </ToolButton>
        <ToolButton label="Underline" shortcut="⌘U" active={state.underline} onClick={() => chain().toggleUnderline().run()}>
          <Underline />
        </ToolButton>
        <ToolButton label="Strikethrough" active={state.strike} onClick={() => chain().toggleStrike().run()}>
          <Strikethrough />
        </ToolButton>
        <ToolButton label="Code" active={state.code} onClick={() => chain().toggleCode().run()}>
          <Code />
        </ToolButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolButton label="Bulleted list" active={state.bullet} onClick={() => chain().toggleBulletList().run()}>
          <List />
        </ToolButton>
        <ToolButton label="Numbered list" active={state.ordered} onClick={() => chain().toggleOrderedList().run()}>
          <ListOrdered />
        </ToolButton>
        <ToolButton label="Quote" active={state.quote} onClick={() => chain().toggleBlockquote().run()}>
          <Quote />
        </ToolButton>
        <ToolButton label="Code block" active={state.codeBlock} onClick={() => chain().toggleCodeBlock().run()}>
          <SquareCode />
        </ToolButton>
        <ToolButton label="Divider" onClick={() => chain().setHorizontalRule().run()}>
          <Minus />
        </ToolButton>
      </ToolbarGroup>
    </Toolbar>
  );
}

function LiveDocumentEditor({ initialTitle = "Q1 plan", initialContent = defaultContent, placeholder = "Write something, or use headings to add structure…", onSave, className }: DocumentEditorProps) {
  const id = useId();
  const [title, setTitle] = useState(initialTitle);
  const [status, setStatus] = useState<"saved" | "saving" | "dirty" | "failed">("saved");
  const [revision, setRevision] = useState(0);

  const editor = useEditor({
    extensions: [StarterKit, Placeholder.configure({ placeholder })],
    content: initialContent,
    immediatelyRender: false,
    editorProps: { attributes: { "aria-label": "Document content", "aria-multiline": "true", role: "textbox" } },
    onUpdate: () => {
      setStatus("dirty");
      setRevision((value) => value + 1);
    },
  });

  const words = useMemo(() => (editor ? editor.getText().trim().split(/\s+/).filter(Boolean).length : 0), [editor, revision]);

  useEffect(() => {
    if (revision === 0 || !editor) return;
    const timer = window.setTimeout(async () => {
      setStatus("saving");
      try {
        if (onSave) await onSave({ title, html: editor.getHTML() });
        else await new Promise((resolve) => setTimeout(resolve, 500));
        setStatus("saved");
      } catch {
        setStatus("failed");
      }
    }, 800);
    return () => window.clearTimeout(timer);
  }, [revision, title, editor, onSave]);

  return (
    <div data-slot="document-editor" className={cn("flex flex-col", className)}>
      <div className="sticky top-14 z-10 flex flex-wrap items-center gap-3 border-b border-border bg-background/80 px-4 py-2 backdrop-blur-md md:px-6">
        {editor ? <EditorToolbar editor={editor} /> : <div className="h-10" />}
        <span className="ml-auto flex items-center gap-1.5 text-caption text-muted-foreground" role="status" aria-live="polite">
          {status === "saving" ? <Loader2 className="size-3.5 animate-spin" aria-hidden="true" /> : status === "saved" ? <Check className="size-3.5 text-success-text" aria-hidden="true" /> : null}
          {status === "failed" && (
            <>
              <span className="text-danger-text">Not saved</span>
              <button type="button" onClick={() => setRevision((value) => value + 1)} className="rounded-sm font-medium text-foreground underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                Try again
              </button>
            </>
          )}
          {status === "saving" ? "Saving…" : status === "saved" ? "Saved" : status === "dirty" ? "Unsaved changes" : ""} · {words} {words === 1 ? "word" : "words"}
        </span>
      </div>
      <div className="mx-auto w-full max-w-3xl px-4 py-10 md:px-6">
        <label htmlFor={`${id}-title`} className="sr-only">
          Document title
        </label>
        <input
          id={`${id}-title`}
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            setStatus("dirty");
            setRevision((value) => value + 1);
          }}
          placeholder="Untitled"
          className="w-full bg-transparent text-display-sm tracking-tight outline-none placeholder:text-muted-foreground"
        />
        <EditorContent
          editor={editor}
          className={cn(
            "mt-6 text-body-lg [&_.ProseMirror]:min-h-80 [&_.ProseMirror]:outline-none",
            "[&_.ProseMirror>*+*]:mt-4 [&_h1]:text-title-lg [&_h2]:text-title [&_h3]:text-title-sm [&_strong]:font-semibold",
            "[&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mt-1 [&_li_p]:m-0 [&_li]:marker:text-primary",
            "[&_blockquote]:border-l-2 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_blockquote]:text-muted-foreground",
            "[&_code]:rounded-md [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.875em]",
            "[&_pre]:rounded-xl [&_pre]:bg-fenix-black [&_pre]:p-4 [&_pre]:text-fenix-white [&_pre_code]:bg-transparent [&_pre_code]:p-0",
            "[&_hr]:my-8 [&_hr]:border-border [&_a]:text-primary [&_a]:underline",
            "[&_.is-editor-empty:first-child]:before:pointer-events-none [&_.is-editor-empty:first-child]:before:float-left [&_.is-editor-empty:first-child]:before:h-0 [&_.is-editor-empty:first-child]:before:text-muted-foreground [&_.is-editor-empty:first-child]:before:content-[attr(data-placeholder)]",
          )}
        />
      </div>
    </div>
  );
}

function DocumentEditor(props: DocumentEditorProps) {
  return (
    <Suspense fallback={null}>
      <LiveDocumentEditor {...props} />
    </Suspense>
  );
}

export { DocumentEditor };
