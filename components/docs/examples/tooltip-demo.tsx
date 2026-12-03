"use client";

import { Archive, Copy, Pencil, Share2 } from "lucide-react";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Kbd } from "@/registry/fenix-ui/ui/kbd";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/registry/fenix-ui/ui/tooltip";

const tools = [
  { label: "Edit", icon: Pencil, shortcut: "E" },
  { label: "Duplicate", icon: Copy, shortcut: "D" },
  { label: "Share", icon: Share2, shortcut: "S" },
  { label: "Archive", icon: Archive, shortcut: "A" },
];

export default function TooltipDemo() {
  return (
    <TooltipProvider>
      <div className="flex items-center gap-1">
        {tools.map((tool) => (
          <Tooltip key={tool.label}>
            <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label={tool.label} />}>
              <tool.icon />
            </TooltipTrigger>
            <TooltipContent>
              {tool.label}
              <Kbd className="border-background/20 bg-background/10 text-background shadow-none">⌘{tool.shortcut}</Kbd>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
