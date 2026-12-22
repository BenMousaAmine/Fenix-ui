"use client";

import { Fragment, useEffect, useId, useMemo, useRef, useState, type DragEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { Download, File as FileIcon, FileArchive, FileImage, FileSpreadsheet, FileText, FileVideo, Folder, FolderPlus, LayoutGrid, List, Search, Share2, Trash2, Upload, UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/registry/fenix-ui/ui/breadcrumb";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "@/registry/fenix-ui/ui/drawer";
import { Meter } from "@/registry/fenix-ui/ui/meter";
import { Progress } from "@/registry/fenix-ui/ui/progress";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { toast } from "@/registry/fenix-ui/ui/toast";

type Kind = "folder" | "pdf" | "image" | "sheet" | "doc" | "video" | "archive" | "other";

type Item = { id: string; name: string; kind: Kind; size: number; modified: string; parent: string | null; owner: string };

type Upload = { id: string; name: string; size: number; progress: number };

const kindStyle: Record<Kind, { icon: LucideIcon; color: string; label: string }> = {
  folder: { icon: Folder, color: "text-fenix-amber-9 bg-fenix-amber-3", label: "Folder" },
  pdf: { icon: FileText, color: "text-fenix-red-11 bg-fenix-red-3", label: "PDF" },
  image: { icon: FileImage, color: "text-[oklch(0.55_0.18_300)] bg-[oklch(0.94_0.04_300)] dark:bg-[oklch(0.3_0.08_300)] dark:text-[oklch(0.8_0.12_300)]", label: "Image" },
  sheet: { icon: FileSpreadsheet, color: "text-fenix-green-11 bg-fenix-green-3", label: "Spreadsheet" },
  doc: { icon: FileText, color: "text-fenix-blue-11 bg-fenix-blue-3", label: "Document" },
  video: { icon: FileVideo, color: "text-[oklch(0.55_0.17_20)] bg-[oklch(0.94_0.04_20)] dark:bg-[oklch(0.3_0.08_20)] dark:text-[oklch(0.8_0.12_20)]", label: "Video" },
  archive: { icon: FileArchive, color: "text-muted-foreground bg-muted", label: "Archive" },
  other: { icon: FileIcon, color: "text-muted-foreground bg-muted", label: "File" },
};

const seed: ReadonlyArray<Item> = [
  { id: "f1", name: "Contracts", kind: "folder", size: 0, modified: "today", parent: null, owner: "Emma Carter" },
  { id: "f2", name: "Marketing", kind: "folder", size: 0, modified: "yesterday", parent: null, owner: "Sarah Collins" },
  { id: "f3", name: "Reports", kind: "folder", size: 0, modified: "Mon", parent: null, owner: "Mark Bennett" },
  { id: "a1", name: "2027 plan.pdf", kind: "pdf", size: 2_400_000, modified: "today", parent: null, owner: "Emma Carter" },
  { id: "a2", name: "Price list.xlsx", kind: "sheet", size: 340_000, modified: "yesterday", parent: null, owner: "Luke Foster" },
  { id: "a3", name: "New logo.png", kind: "image", size: 1_200_000, modified: "Nov 3", parent: null, owner: "Sarah Collins" },
  { id: "c1", name: "Lumen contract 2027.pdf", kind: "pdf", size: 820_000, modified: "today", parent: "f1", owner: "Emma Carter" },
  { id: "c2", name: "Orbitly NDA.pdf", kind: "pdf", size: 410_000, modified: "Oct 12", parent: "f1", owner: "Mark Bennett" },
  { id: "m1", name: "Holiday campaign.mp4", kind: "video", size: 48_000_000, modified: "yesterday", parent: "f2", owner: "Sarah Collins" },
  { id: "m2", name: "Product photos.zip", kind: "archive", size: 96_000_000, modified: "Nov 2", parent: "f2", owner: "Elena Martin" },
  { id: "m3", name: "Newsletter copy.docx", kind: "doc", size: 64_000, modified: "Nov 1", parent: "f2", owner: "Sarah Collins" },
  { id: "r1", name: "November report.pdf", kind: "pdf", size: 1_800_000, modified: "Mon", parent: "f3", owner: "Mark Bennett" },
  { id: "r2", name: "Sales by channel.xlsx", kind: "sheet", size: 220_000, modified: "Mon", parent: "f3", owner: "Mark Bennett" },
];

function kindOf(name: string): Kind {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  if (ext === "pdf") return "pdf";
  if (["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(ext)) return "image";
  if (["xlsx", "xls", "csv", "numbers"].includes(ext)) return "sheet";
  if (["doc", "docx", "txt", "md", "pages"].includes(ext)) return "doc";
  if (["mp4", "mov", "webm"].includes(ext)) return "video";
  if (["zip", "rar", "7z"].includes(ext)) return "archive";
  return "other";
}

function formatSize(bytes: number): string {
  if (bytes === 0) return "—";
  const units = ["B", "KB", "MB", "GB"];
  const exponent = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  return `${(bytes / 1024 ** exponent).toLocaleString("en-US", { maximumFractionDigits: 1 })} ${units[exponent]}`;
}

function KindIcon({ kind, className }: { kind: Kind; className?: string }) {
  const style = kindStyle[kind];
  return (
    <span className={cn("flex shrink-0 items-center justify-center rounded-xl", style.color, className)}>
      <style.icon className="size-1/2" aria-hidden="true" />
    </span>
  );
}

type FileManagerProps = {
  initialItems?: ReadonlyArray<Item>;
  quota?: number;
  onDownload?: (item: Item) => void;
  onShare?: (item: Item) => void;
  className?: string;
};

function FileManager({ initialItems = seed, quota = 100 * 1024 ** 3, onDownload, onShare, className }: FileManagerProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const dragDepth = useRef(0);
  const [items, setItems] = useState(() => [...initialItems]);
  const [folder, setFolder] = useState<string | null>(null);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [query, setQuery] = useState("");
  const [dragging, setDragging] = useState(false);
  const [uploads, setUploads] = useState<Array<Upload>>([]);
  const [preview, setPreview] = useState<Item | null>(null);
  const [renaming, setRenaming] = useState<string | null>(null);

  const path = useMemo(() => {
    const trail: Array<Item> = [];
    let current = items.find((item) => item.id === folder);
    while (current) {
      trail.unshift(current);
      const parent = current.parent;
      current = items.find((item) => item.id === parent);
    }
    return trail;
  }, [items, folder]);

  const visible = useMemo(() => {
    const text = query.trim().toLowerCase();
    const scope = text ? items.filter((item) => item.name.toLowerCase().includes(text)) : items.filter((item) => item.parent === folder);
    return [...scope].sort((a, b) => Number(b.kind === "folder") - Number(a.kind === "folder") || a.name.localeCompare(b.name, "en-US"));
  }, [items, folder, query]);

  const used = items.reduce((total, item) => total + item.size, 0) + 46 * 1024 ** 3;

  const uploading = uploads.some((upload) => upload.progress < 100);

  useEffect(() => {
    if (!uploading) return;
    const timer = window.setInterval(() => {
      setUploads((list) => list.map((upload) => ({ ...upload, progress: Math.min(100, upload.progress + 6 + (upload.name.length % 9)) })));
    }, 180);
    return () => window.clearInterval(timer);
  }, [uploading]);

  useEffect(() => {
    const finished = uploads.filter((upload) => upload.progress >= 100);
    if (finished.length === 0) return;
    const ids = new Set(finished.map((upload) => upload.id));
    setUploads((list) => list.filter((upload) => !ids.has(upload.id)));
    setItems((current) => [...current.filter((item) => !ids.has(item.id)), ...finished.map((upload) => ({ id: upload.id, name: upload.name, kind: kindOf(upload.name), size: upload.size, modified: "just now", parent: folder, owner: "Emma Carter" }))]);
    toast.success(finished.length === 1 ? `${finished[0]?.name} uploaded` : `${finished.length} files uploaded`);
  }, [uploads, folder]);

  const addFiles = (files: FileList | null) => {
    if (!files?.length) return;
    setUploads((list) => [...list, ...Array.from(files, (file, index) => ({ id: `u${Date.now()}-${index}`, name: file.name, size: file.size, progress: 0 }))]);
  };

  const onDrag = (event: DragEvent<HTMLDivElement>, type: "enter" | "leave" | "over" | "drop") => {
    if (!event.dataTransfer.types.includes("Files")) return;
    event.preventDefault();
    if (type === "enter") dragDepth.current += 1;
    if (type === "leave") dragDepth.current -= 1;
    if (type === "drop") {
      dragDepth.current = 0;
      addFiles(event.dataTransfer.files);
    }
    setDragging(dragDepth.current > 0);
  };

  const openItem = (item: Item) => {
    if (item.kind === "folder") {
      setFolder(item.id);
      setQuery("");
    } else setPreview(item);
  };

  const newFolder = () => {
    const folderId = `f${Date.now()}`;
    setItems((current) => [...current, { id: folderId, name: "New folder", kind: "folder", size: 0, modified: "just now", parent: folder, owner: "Emma Carter" }]);
    setRenaming(folderId);
  };

  const remove = (item: Item) => {
    const removed = items.map((entry, position) => ({ entry, position })).filter(({ entry }) => entry.id === item.id || entry.parent === item.id);
    setItems((current) => current.filter((entry) => entry.id !== item.id && entry.parent !== item.id));
    setPreview(null);
    toast(`${item.name} moved to trash`, { action: { label: "Undo", onClick: () => setItems((current) => removed.reduce((list, { entry, position }) => list.toSpliced(position, 0, entry), current)) } });
  };

  const name = (item: Item) =>
    renaming === item.id ? (
      <input
        autoFocus
        defaultValue={item.name}
        aria-label="Folder name"
        onClick={(event) => event.stopPropagation()}
        onBlur={(event) => {
          const value = event.target.value.trim() || item.name;
          setItems((current) => current.map((entry) => (entry.id === item.id ? { ...entry, name: value } : entry)));
          setRenaming(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter") event.currentTarget.blur();
          if (event.key === "Escape") setRenaming(null);
        }}
        className="w-full rounded-md border border-primary bg-background px-1.5 py-0.5 text-body-sm pointer-coarse:text-body/5 outline-none"
      />
    ) : (
      <span className="truncate text-body-sm font-medium">{item.name}</span>
    );

  return (
    <div
      data-slot="file-manager"
      className={cn("relative flex min-h-[calc(100svh-3.5rem)] flex-col", className)}
      onDragEnter={(event) => onDrag(event, "enter")}
      onDragLeave={(event) => onDrag(event, "leave")}
      onDragOver={(event) => onDrag(event, "over")}
      onDrop={(event) => onDrag(event, "drop")}
    >
      <div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-4 md:px-6">
        <Breadcrumb className="min-w-0 flex-1">
          <BreadcrumbList className="text-title-sm">
            <BreadcrumbItem>
              {folder ? (
                <button type="button" onClick={() => setFolder(null)} className="text-muted-foreground transition-colors hover:text-foreground">
                  All files
                </button>
              ) : (
                <BreadcrumbPage className="text-title-sm">All files</BreadcrumbPage>
              )}
            </BreadcrumbItem>
            {path.map((entry, index) => (
              <Fragment key={entry.id}>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  {index === path.length - 1 ? (
                    <BreadcrumbPage className="text-title-sm">{entry.name}</BreadcrumbPage>
                  ) : (
                    <button type="button" onClick={() => setFolder(entry.id)} className="text-muted-foreground transition-colors hover:text-foreground">
                      {entry.name}
                    </button>
                  )}
                </BreadcrumbItem>
              </Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
        <div className="relative max-md:w-full">
          <label htmlFor={`${id}-search`} className="sr-only">
            Search files
          </label>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input id={`${id}-search`} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search all files…" className="h-9 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-body-sm pointer-coarse:text-body outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50 md:w-56" />
        </div>
        <SegmentedControl value={view} onValueChange={setView} size="sm" aria-label="View">
          <SegmentedControlItem value="grid" aria-label="Grid">
            <LayoutGrid className="size-4" />
          </SegmentedControlItem>
          <SegmentedControlItem value="list" aria-label="List">
            <List className="size-4" />
          </SegmentedControlItem>
        </SegmentedControl>
        <Button variant="outline" size="sm" onClick={newFolder}>
          <FolderPlus />
          New folder
        </Button>
        <input ref={input} type="file" multiple className="sr-only" aria-label="Upload files" onChange={(event) => { addFiles(event.target.files); event.target.value = ""; }} />
        <Button size="sm" onClick={() => input.current?.click()}>
          <Upload />
          Upload
        </Button>
      </div>
      <div className="flex-1 p-4 md:p-6">
        {visible.length === 0 ? (
          <button type="button" onClick={() => input.current?.click()} className="flex w-full flex-col items-center gap-3 rounded-3xl border-2 border-dashed border-border px-6 py-20 text-center text-muted-foreground transition-colors hover:border-primary hover:text-foreground">
            <UploadCloud className="size-10" aria-hidden="true" />
            <span className="text-body font-medium text-foreground">{query ? "No files found" : "This folder is empty"}</span>
            <span className="text-body-sm">Drag files here or click to upload them</span>
          </button>
        ) : view === "grid" ? (
          <motion.ul layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6">
            <AnimatePresence initial={false}>
              {visible.map((item) => (
                <motion.li key={item.id} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={spring.smooth}>
                  <div role="button" tabIndex={0} onClick={() => openItem(item)} onKeyDown={(event) => (event.key === "Enter" || event.key === " ") && (event.preventDefault(), openItem(item))} className="flex h-full cursor-pointer flex-col gap-3 rounded-2xl border border-border bg-card p-3 outline-none transition-[translate,box-shadow] duration-[var(--fenix-duration-snappy)] ease-spring hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:hover:translate-y-0">
                    <KindIcon kind={item.kind} className="aspect-[4/3] w-full rounded-xl" />
                    <span className="flex min-w-0 flex-col gap-0.5 px-1">
                      {name(item)}
                      <span className="text-caption text-muted-foreground">
                        {item.kind === "folder" ? `${items.filter((entry) => entry.parent === item.id).length} ${items.filter((entry) => entry.parent === item.id).length === 1 ? "item" : "items"}` : formatSize(item.size)} · {item.modified}
                      </span>
                    </span>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
            {visible.map((item) => (
              <li key={item.id}>
                <div role="button" tabIndex={0} onClick={() => openItem(item)} onKeyDown={(event) => (event.key === "Enter" || event.key === " ") && (event.preventDefault(), openItem(item))} className="grid cursor-pointer grid-cols-[2.25rem_1fr_auto] items-center gap-3 px-4 py-2.5 outline-none transition-colors hover:bg-accent/50 focus-visible:bg-accent/50 sm:grid-cols-[2.25rem_1fr_8rem_6rem_6rem]">
                  <KindIcon kind={item.kind} className="size-9 rounded-lg" />
                  <span className="min-w-0">{name(item)}</span>
                  <span className="truncate text-caption text-muted-foreground max-sm:hidden">{item.owner}</span>
                  <span className="text-caption text-muted-foreground max-sm:hidden">{item.modified}</span>
                  <span className="text-right text-caption tabular-nums text-muted-foreground">{formatSize(item.size)}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6 max-w-xs">
          <Meter label={`${formatSize(used)} of ${formatSize(quota)}`} value={(used / quota) * 100} />
        </div>
      </div>
      <AnimatePresence>
        {dragging && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pointer-events-none absolute inset-2 z-20 flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-primary bg-fenix-blue-3/80 text-fenix-blue-11 backdrop-blur-sm">
            <motion.span animate={{ y: [0, -6, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>
              <UploadCloud className="size-12" aria-hidden="true" />
            </motion.span>
            <span className="text-title-sm">Drop to upload {path.at(-1) ? `to ${path.at(-1)?.name}` : "here"}</span>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {uploads.length > 0 && (
          <motion.section aria-label="Uploads in progress" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={spring.sheet} data-material="frosted-thick" className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 flex w-80 flex-col gap-3 rounded-2xl p-4 shadow-xl">
            <p className="text-body-sm font-medium">
              Uploading {uploads.length} {uploads.length === 1 ? "file" : "files"}…
            </p>
            {uploads.map((upload) => (
              <div key={upload.id} className="flex flex-col gap-1">
                <span className="flex justify-between gap-2 text-caption">
                  <span className="truncate">{upload.name}</span>
                  <span className="tabular-nums text-muted-foreground">{Math.round(upload.progress)}%</span>
                </span>
                <Progress value={upload.progress} aria-label={`Uploading ${upload.name}`} />
              </div>
            ))}
          </motion.section>
        )}
      </AnimatePresence>
      <Drawer open={preview !== null} onOpenChange={(open) => !open && setPreview(null)} swipeDirection="right">
        {preview && (
          <DrawerContent className="sm:[--drawer-content-width:24rem]">
            <DrawerHeader>
              <DrawerTitle className="truncate">{preview.name}</DrawerTitle>
              <DrawerDescription>{kindStyle[preview.kind].label}</DrawerDescription>
            </DrawerHeader>
            <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-4 pb-4">
              <KindIcon kind={preview.kind} className="aspect-[4/3] w-full rounded-2xl" />
              <dl className="divide-y divide-border rounded-2xl border border-border text-body-sm">
                {[
                  ["Size", formatSize(preview.size)],
                  ["Modified", preview.modified],
                  ["Owner", preview.owner],
                  ["Location", path.at(-1)?.name ?? "All files"],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 px-4 py-2.5">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="truncate font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <DrawerFooter className="flex-row border-t border-border">
              {onDownload && (
                <Button variant="outline" className="flex-1" onClick={() => onDownload(preview)}>
                  <Download />
                  Download
                </Button>
              )}
              {onShare && (
                <Button variant="outline" className="flex-1" onClick={() => onShare(preview)}>
                  <Share2 />
                  Share
                </Button>
              )}
              <Button variant="destructive-soft" size="icon" aria-label={`Delete ${preview.name}`} onClick={() => remove(preview)}>
                <Trash2 />
              </Button>
            </DrawerFooter>
          </DrawerContent>
        )}
      </Drawer>
    </div>
  );
}

export { FileManager };
