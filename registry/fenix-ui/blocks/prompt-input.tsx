"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type DragEvent, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, FileText, Mic, Paperclip, Square, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { slashCommands } from "@/registry/fenix-ui/blocks/ai-demo-data";
import { ModelPicker } from "@/registry/fenix-ui/blocks/model-picker";
import { spring } from "@/registry/fenix-ui/lib/motion";

type PromptInputProps = {
  onSubmit: (text: string, attachments: ReadonlyArray<string>) => void;
  onStop?: () => void;
  onVoice?: () => void;
  generating?: boolean;
  placeholder?: string;
  model?: string;
  onModelChange?: (id: string) => void;
  commands?: ReadonlyArray<{ command: string; description: string }>;
  autoFocus?: boolean;
  className?: string;
};

function PromptInput({ onSubmit, onStop, onVoice, generating = false, placeholder = "Chiedi qualcosa…", model, onModelChange, commands = slashCommands, autoFocus = false, className }: PromptInputProps) {
  const id = useId();
  const area = useRef<HTMLTextAreaElement>(null);
  const files = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [attachments, setAttachments] = useState<Array<string>>([]);
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);

  const query = /^\/\S*$/.test(value) ? value.toLowerCase() : null;
  const matches = query === null ? [] : commands.filter((item) => item.command.startsWith(query));
  const menuOpen = matches.length > 0;

  useLayoutEffect(() => {
    const node = area.current;
    if (!node) return;
    node.style.height = "auto";
    node.style.height = `${Math.min(node.scrollHeight, 200)}px`;
  }, [value]);

  useEffect(() => setActive(0), [query]);

  const submit = () => {
    const text = value.trim();
    if (!text || generating) return;
    onSubmit(text, attachments);
    setValue("");
    setAttachments([]);
  };

  const pick = (command: string) => {
    setValue(`${command} `);
    area.current?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (menuOpen) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        setActive((current) => (current + (event.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length);
        return;
      }
      if (event.key === "Enter" || event.key === "Tab") {
        event.preventDefault();
        const match = matches[active];
        if (match) pick(match.command);
        return;
      }
      if (event.key === "Escape") {
        setValue("");
        return;
      }
    }
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    }
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    setAttachments((current) => [...current, ...Array.from(list, (file) => file.name)].slice(0, 5));
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    addFiles(event.dataTransfer.files);
  };

  return (
    <div data-slot="prompt-input" className={cn("relative", className)}>
      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            id={`${id}-commands`}
            role="listbox"
            aria-label="Comandi"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={spring.snappy}
            data-material="frosted-thick"
            className="absolute inset-x-0 bottom-full z-10 mb-2 flex flex-col rounded-2xl p-1.5 shadow-lg"
          >
            {matches.map((item, index) => (
              <li key={item.command} id={`${id}-command-${index}`} role="option" aria-selected={index === active}>
                <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => pick(item.command)} onMouseEnter={() => setActive(index)} className={cn("flex w-full items-baseline gap-3 rounded-xl px-3 py-2 text-left text-body-sm", index === active && "bg-accent")}>
                  <span className="font-mono font-medium">{item.command}</span>
                  <span className="truncate text-footnote text-muted-foreground">{item.description}</span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn("flex flex-col gap-2 rounded-3xl border bg-card p-2 shadow-sm transition-[border-color,box-shadow] focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30", dragging ? "border-primary border-dashed" : "border-border")}
      >
        {attachments.length > 0 && (
          <ul className="flex flex-wrap gap-2 px-2 pt-1" aria-label="Allegati">
            {attachments.map((name, index) => (
              <li key={`${name}-${index}`} className="flex items-center gap-2 rounded-xl bg-muted py-1 pl-2 pr-1 text-footnote">
                <FileText className="size-4 text-muted-foreground" aria-hidden="true" />
                <span className="max-w-40 truncate">{name}</span>
                <button type="button" aria-label={`Togli ${name}`} onClick={() => setAttachments((current) => current.filter((_, item) => item !== index))} className="flex size-5 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground">
                  <X className="size-3" />
                </button>
              </li>
            ))}
          </ul>
        )}
        <label htmlFor={`${id}-text`} className="sr-only">
          Messaggio
        </label>
        <textarea
          id={`${id}-text`}
          ref={area}
          rows={1}
          value={value}
          autoFocus={autoFocus}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          role={menuOpen ? "combobox" : undefined}
          aria-expanded={menuOpen || undefined}
          aria-controls={menuOpen ? `${id}-commands` : undefined}
          aria-activedescendant={menuOpen ? `${id}-command-${active}` : undefined}
          className="max-h-[200px] w-full resize-none bg-transparent px-3 pt-2 text-body outline-none placeholder:text-muted-foreground"
        />
        <div className="flex items-center gap-1">
          <input ref={files} type="file" multiple className="sr-only" tabIndex={-1} aria-hidden="true" onChange={(event) => { addFiles(event.target.files); event.target.value = ""; }} />
          <button type="button" aria-label="Allega file" onClick={() => files.current?.click()} className="flex size-9 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
            <Paperclip className="size-4" />
          </button>
          {model && onModelChange && <ModelPicker value={model} onValueChange={onModelChange} />}
          <span className="flex-1 truncate pr-2 text-right text-caption text-muted-foreground">
            <span className="hidden sm:inline">{value ? "Maiusc + Invio per andare a capo" : "Scrivi / per i comandi"}</span>
          </span>
          {onVoice && (
            <button type="button" aria-label="Parla con la voce" onClick={onVoice} className="flex size-9 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
              <Mic className="size-4" />
            </button>
          )}
          <AnimatePresence mode="popLayout" initial={false}>
            {generating ? (
              <motion.button key="stop" type="button" aria-label="Ferma la risposta" onClick={onStop} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={spring.snappy} className="flex size-9 items-center justify-center rounded-full bg-foreground text-background outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                <Square className="size-3.5 fill-current" />
              </motion.button>
            ) : (
              <motion.button key="send" type="button" aria-label="Invia" disabled={!value.trim()} onClick={submit} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={spring.snappy} className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground outline-none transition-opacity focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-40">
                <ArrowUp className="size-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export { PromptInput };
