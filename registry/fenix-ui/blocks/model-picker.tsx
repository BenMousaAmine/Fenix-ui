"use client";

import { Check, ChevronDown, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { models as demo, type Model } from "@/registry/fenix-ui/blocks/ai-demo-data";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/registry/fenix-ui/ui/dropdown-menu";

function Dots({ value, label }: { value: number; label: string }) {
  return (
    <span className="flex items-center gap-1.5 text-caption text-muted-foreground" aria-label={`${label}: ${value} su 3`}>
      {label}
      <span className="flex gap-0.5" aria-hidden="true">
        {[1, 2, 3].map((dot) => (
          <span key={dot} className={cn("size-1.5 rounded-full", dot <= value ? "bg-primary" : "bg-fenix-gray-6")} />
        ))}
      </span>
    </span>
  );
}

type ModelPickerProps = {
  models?: ReadonlyArray<Model>;
  value: string;
  onValueChange: (id: string) => void;
  className?: string;
};

function ModelPicker({ models = demo, value, onValueChange, className }: ModelPickerProps) {
  const current = models.find((model) => model.id === value) ?? models[0];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger data-slot="model-picker" aria-label={`Modello: ${current?.name ?? ""}`} className={cn("inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-body-sm font-medium outline-none transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 data-[popup-open]:bg-accent", className)}>
        <Sparkles className="size-4 text-primary" aria-hidden="true" />
        {current?.name}
        <ChevronDown className="size-3.5 text-muted-foreground" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Modello</DropdownMenuLabel>
          {models.map((model) => (
            <DropdownMenuItem key={model.id} onClick={() => onValueChange(model.id)} className="flex-col items-stretch gap-1 py-2">
              <span className="flex items-center gap-2">
                <span className="font-medium">{model.name}</span>
                {model.badge && <span className="rounded-full bg-fenix-blue-3 px-1.5 py-px text-[10px] font-semibold text-fenix-blue-11">{model.badge}</span>}
                {model.id === current?.id && <Check className="ml-auto size-4 text-primary" aria-label="Selezionato" />}
              </span>
              <span className="text-caption text-muted-foreground">{model.description}</span>
              <span className="flex flex-wrap gap-x-4 gap-y-1">
                <Dots value={model.intelligence} label="Intelligenza" />
                <Dots value={model.speed} label="Velocità" />
                <span className="text-caption text-muted-foreground">{model.context}</span>
              </span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { ModelPicker };
