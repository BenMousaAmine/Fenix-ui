"use client";

import { useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronRight, File, FileCode, FileImage, FileJson, FileText, Folder, FolderOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";

export type FileTreeNode = {
  id: string;
  name: string;
  children?: ReadonlyArray<FileTreeNode>;
  icon?: ReactNode;
};

type FileTreeProps = {
  items: ReadonlyArray<FileTreeNode>;
  defaultExpanded?: ReadonlyArray<string>;
  selected?: string;
  onSelect?: (node: FileTreeNode) => void;
  label?: string;
  className?: string;
};

type Visible = { node: FileTreeNode; depth: number; parent: string | null };

function fileIcon(name: string): ReactNode {
  const extension = name.split(".").pop()?.toLowerCase() ?? "";
  if (["ts", "tsx", "js", "jsx", "css", "html"].includes(extension)) return <FileCode />;
  if (extension === "json") return <FileJson />;
  if (["png", "jpg", "jpeg", "svg", "webp", "gif"].includes(extension)) return <FileImage />;
  if (["md", "mdx", "txt"].includes(extension)) return <FileText />;
  return <File />;
}

function flatten(items: ReadonlyArray<FileTreeNode>, expanded: Set<string>, depth = 1, parent: string | null = null): Array<Visible> {
  return items.flatMap((node) => [{ node, depth, parent }, ...(node.children && expanded.has(node.id) ? flatten(node.children, expanded, depth + 1, node.id) : [])]);
}

function FileTree({ items, defaultExpanded = [], selected, onSelect, label = "File", className }: FileTreeProps) {
  const [expanded, setExpanded] = useState(() => new Set(defaultExpanded));
  const [inner, setInner] = useState<string | undefined>(selected);
  const [focused, setFocused] = useState<string | undefined>(items[0]?.id);
  const refs = useRef(new Map<string, HTMLDivElement | null>());
  const active = selected ?? inner;
  const visible = useMemo(() => flatten(items, expanded), [items, expanded]);

  const toggle = (id: string, open?: boolean) =>
    setExpanded((current) => {
      const next = new Set(current);
      const shouldOpen = open ?? !next.has(id);
      if (shouldOpen) next.add(id);
      else next.delete(id);
      return next;
    });

  const choose = (node: FileTreeNode) => {
    setInner(node.id);
    onSelect?.(node);
  };

  const focus = (id: string | undefined) => {
    if (!id) return;
    setFocused(id);
    refs.current.get(id)?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>, entry: Visible) => {
    const index = visible.findIndex((item) => item.node.id === entry.node.id);
    const isFolder = Boolean(entry.node.children);
    const open = expanded.has(entry.node.id);
    const handlers: Record<string, () => void> = {
      ArrowDown: () => focus(visible[index + 1]?.node.id),
      ArrowUp: () => focus(visible[index - 1]?.node.id),
      Home: () => focus(visible[0]?.node.id),
      End: () => focus(visible[visible.length - 1]?.node.id),
      ArrowRight: () => {
        if (isFolder && !open) toggle(entry.node.id, true);
        else if (isFolder) focus(visible[index + 1]?.node.id);
      },
      ArrowLeft: () => {
        if (isFolder && open) toggle(entry.node.id, false);
        else focus(entry.parent ?? undefined);
      },
      Enter: () => (isFolder ? toggle(entry.node.id) : choose(entry.node)),
      " ": () => (isFolder ? toggle(entry.node.id) : choose(entry.node)),
    };
    const handler = handlers[event.key];
    if (!handler) return;
    event.preventDefault();
    handler();
  };

  const render = (nodes: ReadonlyArray<FileTreeNode>, depth: number, parent: string | null): ReactNode =>
    nodes.map((node) => {
      const isFolder = Boolean(node.children);
      const open = expanded.has(node.id);
      const entry = { node, depth, parent };
      return (
        <li key={node.id} role="none">
          <div
            ref={(element) => {
              refs.current.set(node.id, element);
            }}
            role="treeitem"
            aria-level={depth}
            aria-expanded={isFolder ? open : undefined}
            aria-selected={!isFolder ? active === node.id : undefined}
            tabIndex={focused === node.id ? 0 : -1}
            onFocus={() => setFocused(node.id)}
            onClick={() => (isFolder ? toggle(node.id) : choose(node))}
            onKeyDown={(event) => onKeyDown(event, entry)}
            className={cn(
              "flex h-8 cursor-default select-none items-center gap-1.5 rounded-lg pr-2 text-body-sm outline-none transition-colors duration-150 hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-4 [&_svg]:shrink-0",
              !isFolder && active === node.id && "bg-fenix-blue-3 text-fenix-blue-11 hover:bg-fenix-blue-3",
            )}
            style={{ paddingLeft: (depth - 1) * 16 + 6 }}
          >
            {isFolder ? (
              <ChevronRight aria-hidden="true" className={cn("text-muted-foreground transition-transform duration-[var(--fenix-duration-snappy)] ease-spring motion-reduce:transition-none", open && "rotate-90")} />
            ) : (
              <span aria-hidden="true" className="w-4" />
            )}
            <span aria-hidden="true" className={cn(isFolder ? "text-fenix-blue-9" : "text-muted-foreground")}>
              {node.icon ?? (isFolder ? open ? <FolderOpen /> : <Folder /> : fileIcon(node.name))}
            </span>
            <span className="truncate">{node.name}</span>
          </div>
          {isFolder && (
            <AnimatePresence initial={false}>
              {open && (
                <motion.ul role="group" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring.snappy} className="overflow-hidden">
                  {render(node.children ?? [], depth + 1, node.id)}
                </motion.ul>
              )}
            </AnimatePresence>
          )}
        </li>
      );
    });

  return (
    <ul role="tree" aria-label={label} data-slot="file-tree" className={cn("flex flex-col", className)}>
      {render(items, 1, null)}
    </ul>
  );
}

export { FileTree };
