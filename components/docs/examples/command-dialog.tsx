"use client";

import { useEffect, useState } from "react";
import { FileText, FolderOpen, Plus } from "lucide-react";
import { Button } from "@/registry/fenix-ui/ui/button";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/registry/fenix-ui/ui/command";
import { Kbd } from "@/registry/fenix-ui/ui/kbd";

const files = ["Q3 report", "Launch plan", "Brand guidelines", "Hiring tracker"];

export default function CommandDialogDemo() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "j" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const pick = (value: string) => {
    setPicked(value);
    setOpen(false);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open files
        <Kbd>⌘J</Kbd>
      </Button>
      {picked && <p className="text-footnote text-muted-foreground">Opened {picked}</p>}
      <CommandDialog open={open} onOpenChange={setOpen} title="Open a file" description="Search files and actions">
        <CommandInput placeholder="Search files…" />
        <CommandList>
          <CommandEmpty>No file found.</CommandEmpty>
          <CommandGroup heading="Files">
            {files.map((file) => (
              <CommandItem key={file} onSelect={() => pick(file)}>
                <FileText />
                {file}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Actions">
            <CommandItem onSelect={() => pick("a new file")}>
              <Plus />
              New file
            </CommandItem>
            <CommandItem onSelect={() => pick("the folder")}>
              <FolderOpen />
              Open folder
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </div>
  );
}
