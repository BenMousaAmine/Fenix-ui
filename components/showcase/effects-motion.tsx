"use client";

import { useRef } from "react";
import { Card } from "@/registry/fenix-ui/ui/card";
import { CoverFlow } from "@/registry/fenix-ui/effects/cover-flow";
import { DepthStack } from "@/registry/fenix-ui/effects/depth-stack";
import { DraggableCard } from "@/registry/fenix-ui/effects/draggable-card";
import { ExpandableCard } from "@/registry/fenix-ui/effects/expandable-card";
import { FlipCard } from "@/registry/fenix-ui/effects/flip-card";
import { FocusCards } from "@/registry/fenix-ui/effects/focus-cards";
import { FolderReveal } from "@/registry/fenix-ui/effects/folder-reveal";
import { Marquee } from "@/registry/fenix-ui/effects/marquee";
import { PeelSticker } from "@/registry/fenix-ui/effects/peel-sticker";
import { Reveal, RevealGroup, RevealItem } from "@/registry/fenix-ui/effects/reveal";
import { StickyStack } from "@/registry/fenix-ui/effects/sticky-stack";
import { SwipeDeck } from "@/registry/fenix-ui/effects/swipe-deck";
import { toast } from "@/registry/fenix-ui/ui/toast";

const albums = [
  { id: "a1", title: "Notturno", hue: 262 },
  { id: "a2", title: "Marea", hue: 200 },
  { id: "a3", title: "Brace", hue: 30 },
  { id: "a4", title: "Lido", hue: 160 },
  { id: "a5", title: "Neon", hue: 320 },
  { id: "a6", title: "Polvere", hue: 80 },
  { id: "a7", title: "Ghiaccio", hue: 230 },
];

const people = [
  { id: "p1", name: "Giulia, 29", role: "Product designer a Milano" },
  { id: "p2", name: "Marco, 34", role: "Ingegnere a Torino" },
  { id: "p3", name: "Sara, 27", role: "Fotografa a Napoli" },
  { id: "p4", name: "Luca, 31", role: "Chef a Bologna" },
];

const quotes = [
  "In una settimana abbiamo spostato tutto il team.",
  "La dashboard si legge al primo colpo.",
  "Finalmente un'app che non sembra un modulo fiscale.",
  "Il supporto risponde in pochi minuti.",
  "Le animazioni sono veloci, non distraggono.",
];

function gradient(hue: number): string {
  return `linear-gradient(135deg, oklch(0.7 0.18 ${hue}), oklch(0.45 0.2 ${hue + 40}))`;
}

function Label({ children }: { children: string }) {
  return <span className="font-mono text-caption text-muted-foreground">{children}</span>;
}

export function EffectsMotion() {
  const dragArea = useRef<HTMLDivElement>(null);
  return (
    <div className="flex flex-col gap-14">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="flex flex-col gap-3">
          <Label>flip-card · clic</Label>
          <FlipCard
            className="h-56"
            front={
              <div className="flex h-full flex-col justify-end gap-1 p-5">
                <span className="text-title-sm">Piano Pro</span>
                <span className="text-body-sm text-muted-foreground">Clicca per vedere cosa include</span>
              </div>
            }
            back={
              <ul className="flex h-full flex-col justify-center gap-2 bg-primary p-5 text-body-sm text-primary-foreground">
                <li>Progetti illimitati</li>
                <li>10 membri del team</li>
                <li>Report avanzati</li>
              </ul>
            }
          />
        </div>
        <div className="flex flex-col gap-3">
          <Label>swipe-deck · trascina o usa le frecce</Label>
          <SwipeDeck
            className="h-56"
            items={people}
            getKey={(person) => person.id}
            onSwipe={(person, direction) => toast(direction === "right" ? `Ti piace ${person.name}` : `Scartato ${person.name}`)}
            renderItem={(person) => (
              <div className="flex size-full flex-col justify-end rounded-3xl p-5 text-white shadow-lg" style={{ background: gradient(people.indexOf(person) * 70 + 200) }}>
                <span className="text-title-sm">{person.name}</span>
                <span className="text-body-sm opacity-80">{person.role}</span>
              </div>
            )}
          />
        </div>
        <div className="flex flex-col gap-3">
          <Label>depth-stack · rotella, frecce o bottoni</Label>
          <DepthStack
            className="h-56"
            items={albums.slice(0, 5)}
            getKey={(album) => album.id}
            renderItem={(album) => (
              <div className="flex size-full items-end rounded-3xl p-5 text-white shadow-lg" style={{ background: gradient(album.hue) }}>
                <span className="text-title-sm">{album.title}</span>
              </div>
            )}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Label>cover-flow · clic sulle copertine o frecce</Label>
        <CoverFlow
          items={albums}
          getKey={(album) => album.id}
          getLabel={(album) => album.title}
          renderItem={(album) => (
            <div className="flex size-full items-end p-4 text-left text-white" style={{ background: gradient(album.hue) }}>
              <span className="font-semibold">{album.title}</span>
            </div>
          )}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="flex flex-col gap-3">
          <Label>expandable-card · diventa un dialog</Label>
          <ExpandableCard
            label="Dettagli del progetto Lancio autunno"
            preview={
              <div className="flex flex-col gap-1 p-5">
                <div className="mb-3 h-28 rounded-xl" style={{ background: gradient(262) }} />
                <span className="text-title-sm">Lancio autunno</span>
                <span className="text-body-sm text-muted-foreground">Clicca per aprire</span>
              </div>
            }
          >
            <div className="flex flex-col gap-3 px-5 pb-6 text-body-sm text-muted-foreground">
              <p>Campagna multicanale per il lancio della nuova app: landing, email, social e annunci.</p>
              <p>Scadenza 15 dicembre · 6 persone · 24 file</p>
            </div>
          </ExpandableCard>
        </div>
        <div className="flex flex-col gap-3">
          <Label>draggable-card · trascina dentro il riquadro</Label>
          <div ref={dragArea} className="relative flex h-64 items-center justify-center rounded-2xl border border-dashed border-border">
            <DraggableCard constraints={dragArea} className="w-44 p-4">
              <span className="text-title-sm">Trascinami</span>
              <p className="text-footnote text-muted-foreground">Rimbalza ai bordi con la molla release.</p>
            </DraggableCard>
          </div>
        </div>
        <div className="flex flex-col items-start gap-6">
          <Label>peel-sticker e folder-reveal</Label>
          <PeelSticker className="h-24 w-56">
            <div className="flex h-full items-center gap-3 p-4">
              <span className="flex size-10 items-center justify-center rounded-full bg-fenix-blue-3 text-title-sm">★</span>
              <span className="text-body-sm font-medium">Passa sopra: l&apos;angolo si stacca</span>
            </div>
          </PeelSticker>
          <FolderReveal label="Progetto Rebrand" items={["brief.pdf", "moodboard.png", "logo-v3.svg"]} />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Label>focus-cards · le altre si sfocano</Label>
        <FocusCards className="sm:grid-cols-2 lg:grid-cols-4">
          {albums.slice(0, 4).map((album) => (
            <div key={album.id} className="flex h-40 items-end rounded-2xl p-4 text-white" style={{ background: gradient(album.hue) }}>
              <span className="text-title-sm">{album.title}</span>
            </div>
          ))}
        </FocusCards>
      </div>

      <div className="flex flex-col gap-3">
        <Label>marquee · due righe in direzioni opposte</Label>
        <Marquee duration={40}>
          {quotes.map((quote) => (
            <Card key={quote} className="w-72 shrink-0 gap-0 px-5 py-4 text-body-sm">
              “{quote}”
            </Card>
          ))}
        </Marquee>
        <Marquee duration={40} reverse>
          {quotes.map((quote) => (
            <Card key={quote} className="w-72 shrink-0 gap-0 px-5 py-4 text-body-sm">
              “{quote}”
            </Card>
          ))}
        </Marquee>
      </div>

      <div className="flex flex-col gap-3">
        <Label>reveal · entrano mentre scorri, a cascata</Label>
        <RevealGroup className="grid gap-4 sm:grid-cols-3">
          {["Blur", "Su", "Scala"].map((title, index) => (
            <RevealItem key={title} variant={index === 0 ? "blur" : index === 1 ? "up" : "scale"}>
              <Card className="h-28 justify-end gap-0 px-5 py-4">
                <span className="text-title-sm">{title}</span>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal variant="blur" delay={0.1}>
          <p className="max-w-prose text-body-sm text-muted-foreground">Anche un singolo blocco può entrare con il suo effetto quando arriva nello schermo.</p>
        </Reveal>
      </div>

      <div className="flex flex-col gap-3">
        <Label>sticky-stack · le card si impilano mentre scorri</Label>
        <StickyStack
          top={96}
          items={["Pianifica", "Costruisci", "Lancia", "Misura"].map((title, index) => (
            <div key={title} className="flex h-72 flex-col justify-between rounded-3xl p-8 text-white shadow-xl" style={{ background: gradient(200 + index * 40) }}>
              <span className="font-mono text-caption opacity-80">0{index + 1}</span>
              <span className="text-display-sm">{title}</span>
            </div>
          ))}
        />
      </div>
    </div>
  );
}
