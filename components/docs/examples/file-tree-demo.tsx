"use client";

import { useState } from "react";
import { FileTree, type FileTreeNode } from "@/registry/fenix-ui/ui/file-tree";

const tree: Array<FileTreeNode> = [
  {
    id: "app",
    name: "app",
    children: [
      { id: "layout", name: "layout.tsx" },
      { id: "page", name: "page.tsx" },
    ],
  },
  {
    id: "components",
    name: "components",
    children: [
      { id: "ui", name: "ui", children: [{ id: "button", name: "button.tsx" }, { id: "dialog", name: "dialog.tsx" }] },
      { id: "logo", name: "logo.svg" },
    ],
  },
  { id: "package", name: "package.json" },
  { id: "readme", name: "README.md" },
];

export default function FileTreeDemo() {
  const [file, setFile] = useState("button");
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <FileTree items={tree} defaultExpanded={["components", "ui"]} selected={file} onSelect={(node) => setFile(node.id)} label="Project files" className="rounded-2xl border border-border bg-card p-2" />
      <span className="text-footnote text-muted-foreground">Selected: {file}</span>
    </div>
  );
}
