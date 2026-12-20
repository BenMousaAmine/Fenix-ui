"use client";

import { useState, type CSSProperties } from "react";
import { Check, ChevronsUpDown, Plus, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { workspaces as demo, type Workspace } from "@/registry/fenix-ui/blocks/saas-demo-data";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger } from "@/registry/fenix-ui/ui/dropdown-menu";

function WorkspaceMark({ workspace, className }: { workspace: Workspace; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg bg-[linear-gradient(135deg,oklch(0.65_0.17_var(--hue)),oklch(0.45_0.17_calc(var(--hue)_+_40)))] text-footnote font-bold text-white", className)} style={{ "--hue": workspace.hue } as CSSProperties}>
      {workspace.name[0]}
    </span>
  );
}

const planTone: Record<Workspace["plan"], string> = { Free: "bg-muted text-muted-foreground", Pro: "bg-fenix-blue-3 text-fenix-blue-11", Business: "bg-success-soft text-success-text" };

type WorkspaceSwitcherProps = {
  workspaces?: ReadonlyArray<Workspace>;
  value?: string;
  onValueChange?: (id: string) => void;
  onCreate?: () => void;
  onSettings?: () => void;
  collapsed?: boolean;
  className?: string;
};

function WorkspaceSwitcher({ workspaces = demo, value, onValueChange, onCreate, onSettings, collapsed = false, className }: WorkspaceSwitcherProps) {
  const [internal, setInternal] = useState(workspaces[0]?.id ?? "");
  const selected = value ?? internal;
  const current = workspaces.find((workspace) => workspace.id === selected) ?? workspaces[0];
  if (!current) return null;
  const choose = (id: string) => {
    setInternal(id);
    onValueChange?.(id);
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger data-slot="workspace-switcher" aria-label={`Workspace: ${current.name}`} className={cn("flex w-full items-center gap-2.5 rounded-xl p-1.5 text-left outline-none transition-colors hover:bg-accent/70 focus-visible:ring-3 focus-visible:ring-ring/50 data-[popup-open]:bg-accent/70", collapsed && "w-fit", className)}>
        <WorkspaceMark workspace={current} />
        {!collapsed && (
          <>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-body-sm font-semibold">{current.name}</span>
              <span className="truncate text-caption text-muted-foreground">
                {current.plan} plan · {current.members} {current.members === 1 ? "member" : "members"}
              </span>
            </span>
            <ChevronsUpDown className="size-4 text-muted-foreground" aria-hidden="true" />
          </>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-72">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
          {workspaces.map((workspace, index) => (
            <DropdownMenuItem key={workspace.id} onClick={() => choose(workspace.id)} className="gap-2.5 py-1.5">
              <WorkspaceMark workspace={workspace} className="size-7 rounded-md" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate">{workspace.name}</span>
                <span className="text-caption text-muted-foreground">{workspace.role}</span>
              </span>
              <span className={cn("rounded-full px-1.5 py-px text-[10px] font-semibold", planTone[workspace.plan])}>{workspace.plan}</span>
              {workspace.id === current.id ? <Check className="size-4 text-primary" aria-label="Active" /> : <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        {(onSettings || onCreate) && <DropdownMenuSeparator />}
        {onSettings && (
          <DropdownMenuItem onClick={onSettings} className="gap-2.5">
            <Settings className="size-4" aria-hidden="true" />
            Workspace settings
          </DropdownMenuItem>
        )}
        {onCreate && (
          <DropdownMenuItem onClick={onCreate} className="gap-2.5">
            <Plus className="size-4" aria-hidden="true" />
            Create workspace
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { WorkspaceMark, WorkspaceSwitcher };
