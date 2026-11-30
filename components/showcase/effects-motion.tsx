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
  { id: "a1", title: "Nocturne", hue: 262 },
  { id: "a2", title: "Tide", hue: 200 },
  { id: "a3", title: "Ember", hue: 30 },
  { id: "a4", title: "Shore", hue: 160 },
  { id: "a5", title: "Neon", hue: 320 },
  { id: "a6", title: "Dust", hue: 80 },
  { id: "a7", title: "Ice", hue: 230 },
];

const people = [
  { id: "p1", name: "Emma, 29", role: "Product designer in New York" },
  { id: "p2", name: "Mark, 34", role: "Engineer in Chicago" },
  { id: "p3", name: "Sarah, 27", role: "Photographer in Miami" },
  { id: "p4", name: "Luke, 31", role: "Chef in Austin" },
];

const quotes = [
  "We moved the whole team over in a week.",
  "The dashboard makes sense at first glance.",
  "Finally an app that does not feel like a tax form.",
  "Support answers in minutes.",
  "The animations are fast and never distracting.",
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
          <Label>flip-card · click</Label>
          <FlipCard
            className="h-56"
            front={
              <div className="flex h-full flex-col justify-end gap-1 p-5">
                <span className="text-title-sm">Pro plan</span>
                <span className="text-body-sm text-muted-foreground">Click to see what it includes</span>
              </div>
            }
            back={
              <ul className="flex h-full flex-col justify-center gap-2 bg-primary p-5 text-body-sm text-primary-foreground">
                <li>Unlimited projects</li>
                <li>10 team members</li>
                <li>Advanced reports</li>
              </ul>
            }
          />
        </div>
        <div className="flex flex-col gap-3">
          <Label>swipe-deck · drag or use the arrows</Label>
          <SwipeDeck
            className="h-56"
            items={people}
            getKey={(person) => person.id}
            onSwipe={(person, direction) => toast(direction === "right" ? `You like ${person.name}` : `Passed on ${person.name}`)}
            renderItem={(person) => (
              <div className="flex size-full flex-col justify-end rounded-3xl p-5 text-white shadow-lg" style={{ background: gradient(people.indexOf(person) * 70 + 200) }}>
                <span className="text-title-sm">{person.name}</span>
                <span className="text-body-sm opacity-80">{person.role}</span>
              </div>
            )}
          />
        </div>
        <div className="flex flex-col gap-3">
          <Label>depth-stack · wheel, arrows or buttons</Label>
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
        <Label>cover-flow · click the covers or use the arrows</Label>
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
          <Label>expandable-card · becomes a dialog</Label>
          <ExpandableCard
            label="Fall launch project details"
            preview={
              <div className="flex flex-col gap-1 p-5">
                <div className="mb-3 h-28 rounded-xl" style={{ background: gradient(262) }} />
                <span className="text-title-sm">Fall launch</span>
                <span className="text-body-sm text-muted-foreground">Click to open</span>
              </div>
            }
          >
            <div className="flex flex-col gap-3 px-5 pb-6 text-body-sm text-muted-foreground">
              <p>A multichannel campaign for the new app launch: landing page, email, social and ads.</p>
              <p>Due December 15 · 6 people · 24 files</p>
            </div>
          </ExpandableCard>
        </div>
        <div className="flex flex-col gap-3">
          <Label>draggable-card · drag it inside the box</Label>
          <div ref={dragArea} className="relative flex h-64 items-center justify-center rounded-2xl border border-dashed border-border">
            <DraggableCard constraints={dragArea} className="w-44 p-4">
              <span className="text-title-sm">Drag me</span>
              <p className="text-footnote text-muted-foreground">It bounces off the edges with the release spring.</p>
            </DraggableCard>
          </div>
        </div>
        <div className="flex flex-col items-start gap-6">
          <Label>peel-sticker and folder-reveal</Label>
          <PeelSticker className="h-24 w-56">
            <div className="flex h-full items-center gap-3 p-4">
              <span className="flex size-10 items-center justify-center rounded-full bg-fenix-blue-3 text-title-sm">★</span>
              <span className="text-body-sm font-medium">Hover: the corner peels off</span>
            </div>
          </PeelSticker>
          <FolderReveal label="Rebrand project" items={["brief.pdf", "moodboard.png", "logo-v3.svg"]} />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Label>focus-cards · the others blur</Label>
        <FocusCards className="sm:grid-cols-2 lg:grid-cols-4">
          {albums.slice(0, 4).map((album) => (
            <div key={album.id} className="flex h-40 items-end rounded-2xl p-4 text-white" style={{ background: gradient(album.hue) }}>
              <span className="text-title-sm">{album.title}</span>
            </div>
          ))}
        </FocusCards>
      </div>

      <div className="flex flex-col gap-3">
        <Label>marquee · two rows in opposite directions</Label>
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
        <Label>reveal · they cascade in as you scroll</Label>
        <RevealGroup className="grid gap-4 sm:grid-cols-3">
          {["Blur", "Up", "Scale"].map((title, index) => (
            <RevealItem key={title} variant={index === 0 ? "blur" : index === 1 ? "up" : "scale"}>
              <Card className="h-28 justify-end gap-0 px-5 py-4">
                <span className="text-title-sm">{title}</span>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal variant="blur" delay={0.1}>
          <p className="max-w-prose text-body-sm text-muted-foreground">A single block can also enter with its own effect when it reaches the screen.</p>
        </Reveal>
      </div>

      <div className="flex flex-col gap-3">
        <Label>sticky-stack · cards stack as you scroll</Label>
        <StickyStack
          top={96}
          items={["Plan", "Build", "Launch", "Measure"].map((title, index) => (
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
