"use client";

import { useState } from "react";
import { Bold, Italic, LayoutGrid, List, Plus, Settings, Trash2, Underline } from "lucide-react";
import { Scene } from "@/components/showcase/scene";
import { Button } from "@/registry/fenix-ui/ui/button";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Toggle } from "@/registry/fenix-ui/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/registry/fenix-ui/ui/toggle-group";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-3 md:grid-cols-[9rem_minmax(0,1fr)] md:items-center">
      <span className="font-mono text-caption text-muted-foreground">{label}</span>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

export function UiActions() {
  const [loading, setLoading] = useState(false);
  const [period, setPeriod] = useState("mese");
  const [view, setView] = useState("griglia");

  const fakeSave = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1600);
  };

  return (
    <div className="flex flex-col gap-8">
      <Row label="button · varianti">
        <Button>Salva</Button>
        <Button variant="secondary">Annulla</Button>
        <Button variant="outline">Esporta</Button>
        <Button variant="ghost">Dettagli</Button>
        <Button variant="destructive">
          <Trash2 />
          Elimina
        </Button>
        <Button variant="destructive-soft">Rimuovi</Button>
        <Button variant="link">Scopri di più</Button>
      </Row>
      <Row label="button · misure">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
        <Button size="icon-sm" variant="outline" aria-label="Impostazioni">
          <Settings />
        </Button>
        <Button size="icon" aria-label="Aggiungi">
          <Plus />
        </Button>
      </Row>
      <Row label="button · stati">
        <Button loading={loading} onClick={fakeSave}>
          Salva modifiche
        </Button>
        <Button disabled>Disabilitato</Button>
      </Row>
      <Row label="toggle">
        <Toggle aria-label="Grassetto" variant="outline">
          <Bold />
        </Toggle>
        <ToggleGroup aria-label="Formattazione" multiple>
          <ToggleGroupItem value="bold" aria-label="Grassetto">
            <Bold />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Corsivo">
            <Italic />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Sottolineato">
            <Underline />
          </ToggleGroupItem>
        </ToggleGroup>
      </Row>
      <Row label="segmented control">
        <SegmentedControl aria-label="Periodo" value={period} onValueChange={setPeriod}>
          <SegmentedControlItem value="giorno">Giorno</SegmentedControlItem>
          <SegmentedControlItem value="settimana">Settimana</SegmentedControlItem>
          <SegmentedControlItem value="mese">Mese</SegmentedControlItem>
          <SegmentedControlItem value="anno">Anno</SegmentedControlItem>
        </SegmentedControl>
      </Row>
      <Scene>
        <div className="flex flex-wrap items-center gap-4">
          <Button variant="glass" size="lg">
            Bottone in vetro
          </Button>
          <SegmentedControl aria-label="Vista" value={view} onValueChange={setView} material="liquid" size="lg">
            <SegmentedControlItem value="griglia">
              <LayoutGrid />
              Griglia
            </SegmentedControlItem>
            <SegmentedControlItem value="lista">
              <List />
              Lista
            </SegmentedControlItem>
          </SegmentedControl>
        </div>
      </Scene>
    </div>
  );
}
