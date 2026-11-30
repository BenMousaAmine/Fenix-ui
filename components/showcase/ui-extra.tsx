"use client";

import { useState } from "react";
import { Bug, GitMerge, Rocket, Sparkles, Star } from "lucide-react";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "@/registry/fenix-ui/ui/carousel";
import { FileTree, type FileTreeNode } from "@/registry/fenix-ui/ui/file-tree";
import { FileUpload } from "@/registry/fenix-ui/ui/file-upload";
import { Rating } from "@/registry/fenix-ui/ui/rating";
import { Stepper } from "@/registry/fenix-ui/ui/stepper";
import { Timeline, TimelineItem } from "@/registry/fenix-ui/ui/timeline";

const slides = [
  { title: "Vetro che piega la luce", text: "Rifrazione, dispersione e riflessi calcolati da noi.", hue: 262 },
  { title: "Tema in un clic", text: "Scegli il colore del brand e tutto il sistema si adegua.", hue: 330 },
  { title: "Tabelle senza limiti", text: "Dalla tabella semplice a quella da 28 colonne.", hue: 190 },
  { title: "Molle ovunque", text: "Ogni movimento usa la stessa fisica.", hue: 75 },
  { title: "Pronto per l'AI", text: "Chat, agenti, voce e strumenti, già fatti.", hue: 150 },
];

function Label({ children }: { children: string }) {
  return <span className="font-mono text-caption text-muted-foreground">{children}</span>;
}

export function UiMedia() {
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-3">
        <Label>carousel · autoplay e frecce</Label>
        <Carousel autoplay={4000} loop label="Novità di Fenix">
          <CarouselContent>
            {slides.map((slide) => (
              <CarouselItem key={slide.title}>
                <div
                  className="flex aspect-[16/10] flex-col justify-end gap-1 rounded-2xl p-6 text-white"
                  style={{ background: `linear-gradient(135deg, oklch(0.62 0.2 ${slide.hue}), oklch(0.42 0.16 ${slide.hue + 40}))` }}
                >
                  <p className="text-title-sm">{slide.title}</p>
                  <p className="text-body-sm text-white/85">{slide.text}</p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex items-center justify-between">
            <CarouselDots />
            <div className="flex gap-2">
              <CarouselPrevious />
              <CarouselNext />
            </div>
          </div>
        </Carousel>
        <Label>carousel · più card per volta</Label>
        <Carousel label="Prodotti">
          <CarouselContent>
            {Array.from({ length: 8 }, (_, index) => (
              <CarouselItem key={index} className="basis-[46%] sm:basis-1/3">
                <div className="flex aspect-square flex-col justify-between rounded-2xl border border-border bg-card p-4">
                  <span className="size-10 rounded-xl" style={{ background: `oklch(0.75 0.14 ${index * 45})` }} />
                  <span className="text-body-sm font-medium">Prodotto {index + 1}</span>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-end gap-2">
            <CarouselPrevious />
            <CarouselNext />
          </div>
        </Carousel>
      </div>
      <div className="flex min-w-0 flex-col gap-3">
        <Label>file upload · immagini e PDF fino a 5 MB</Label>
        <FileUpload accept={["image/*", ".pdf"]} maxSize={5 * 1024 * 1024} maxFiles={6} hint="PNG, JPG o PDF, fino a 5 MB. Un file con «errore» nel nome simula un rifiuto del server." />
      </div>
    </div>
  );
}

const steps = [
  { title: "Account", description: "Email e password" },
  { title: "Azienda", description: "Nome e settore" },
  { title: "Piano", description: "Scegli come pagare" },
  { title: "Fatto", description: "Inizia a lavorare" },
];

const tree: Array<FileTreeNode> = [
  {
    id: "app",
    name: "app",
    children: [
      { id: "layout", name: "layout.tsx" },
      { id: "page", name: "page.tsx" },
      { id: "vetro", name: "vetro", children: [{ id: "vetro-page", name: "page.tsx" }] },
    ],
  },
  {
    id: "components",
    name: "components",
    children: [
      { id: "ui", name: "ui", children: [{ id: "button", name: "button.tsx" }, { id: "carousel", name: "carousel.tsx" }, { id: "rating", name: "rating.tsx" }] },
      { id: "glass", name: "glass-surface.tsx" },
    ],
  },
  { id: "public", name: "public", children: [{ id: "logo", name: "logo.svg" }, { id: "og", name: "og.png" }] },
  { id: "pkg", name: "package.json" },
  { id: "readme", name: "README.md" },
];

export function UiGuides() {
  const [rating, setRating] = useState(3.5);
  const [step, setStep] = useState(1);
  const [file, setFile] = useState("carousel");
  return (
    <div className="flex flex-col gap-12">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Label>rating</Label>
          <div className="flex flex-wrap items-center gap-4">
            <Rating value={rating} onValueChange={setRating} allowHalf size="lg" label="Il tuo voto" />
            <span className="text-body-sm tabular-nums text-muted-foreground">{rating.toLocaleString("it-IT")} su 5</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Rating defaultValue={4} size="sm" label="Voto rapido" />
            <span className="flex items-center gap-2 text-body-sm">
              <Rating value={4.7} readOnly allowHalf size="sm" label="Media dei clienti" />
              <span className="font-medium">4,7</span>
              <span className="text-muted-foreground">· 1.284 recensioni</span>
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <Label>stepper</Label>
          <Stepper steps={steps} current={step} onStepClick={setStep} />
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0}>
              Indietro
            </Button>
            <Button size="sm" onClick={() => setStep((current) => Math.min(steps.length, current + 1))} disabled={step === steps.length}>
              Avanti
            </Button>
          </div>
        </div>
      </div>
      <div className="grid gap-10 lg:grid-cols-3">
        <div className="flex flex-col gap-4">
          <Label>stepper · verticale con errore</Label>
          <Stepper steps={steps} current={2} status="error" orientation="vertical" />
        </div>
        <div className="flex flex-col gap-4">
          <Label>timeline</Label>
          <Timeline>
            <TimelineItem title="Versione 2.4 rilasciata" time="oggi, 10:12" tone="success" icon={<Rocket />}>
              Vetro, tabelle complete e configuratore.
            </TimelineItem>
            <TimelineItem title="Unito il ramo del dock" time="ieri" tone="primary" icon={<GitMerge />} />
            <TimelineItem title="Corretto il calcolo IVA" time="28 nov" tone="danger" icon={<Bug />}>
              L&apos;IVA veniva arrotondata due volte.
            </TimelineItem>
            <TimelineItem title="Nuove varianti dei badge" time="26 nov" icon={<Sparkles />} />
            <TimelineItem title="Primo cliente in Svizzera" time="20 nov" tone="warning" icon={<Star />} />
          </Timeline>
        </div>
        <div className="flex flex-col gap-4">
          <Label>file tree · frecce, Invio e Spazio</Label>
          <div className="rounded-2xl border border-border bg-card p-2">
            <FileTree items={tree} defaultExpanded={["app", "components", "ui"]} selected={file} onSelect={(node) => setFile(node.id)} label="File del progetto" />
          </div>
        </div>
      </div>
    </div>
  );
}
