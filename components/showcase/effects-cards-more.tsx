"use client";

import type { ReactNode } from "react";
import { Bot, Camera, Cloud, Code2, Database, FileCode, Globe2, Layers, Lock, Mail, Music2, Palette, Rocket, Search, Server, Smartphone, Sparkles, Terminal, Zap } from "lucide-react";
import { AnimatedTooltip } from "@/registry/fenix-ui/effects/animated-tooltip";
import { CardStack } from "@/registry/fenix-ui/effects/card-stack";
import { ElectricBorder } from "@/registry/fenix-ui/effects/electric-border";
import { IconCloud } from "@/registry/fenix-ui/effects/icon-cloud";
import { LinkPreview } from "@/registry/fenix-ui/effects/link-preview";
import { Marquee3d } from "@/registry/fenix-ui/effects/marquee-3d";
import { PixelCard } from "@/registry/fenix-ui/effects/pixel-card";

function Demo({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-caption text-muted-foreground">{label}</span>
      <div className={className ?? "flex min-h-64 items-center justify-center rounded-3xl border border-border p-6"}>{children}</div>
    </div>
  );
}

const quotes = [
  { id: "1", name: "Giulia Rossi", role: "Design lead, Orbita", text: "Il vetro ci ha fatto risparmiare settimane: è già accessibile e funziona ovunque." },
  { id: "2", name: "Marco Bianchi", role: "CTO, Pagina", text: "Le tabelle da 28 colonne su telefono diventano card da sole. Incredibile." },
  { id: "3", name: "Sara Conti", role: "Founder, Lumen", text: "Abbiamo cambiato il colore del brand e tutto il prodotto si è adeguato in un secondo." },
  { id: "4", name: "Luca Greco", role: "Frontend, Nuvola", text: "Le molle sono le stesse ovunque: il prodotto sembra fatto da una persona sola." },
];

const people = [
  { id: "gr", name: "Giulia Rossi", role: "Design", initials: "GR", color: "var(--fenix-blue-9)" },
  { id: "mb", name: "Marco Bianchi", role: "Ingegneria", initials: "MB", color: "var(--fenix-purple-9)" },
  { id: "sc", name: "Sara Conti", role: "Prodotto", initials: "SC", color: "var(--fenix-pink-9)" },
  { id: "lg", name: "Luca Greco", role: "Dati", initials: "LG", color: "var(--fenix-teal-9)" },
  { id: "ef", name: "Elena Fontana", role: "Vendite", initials: "EF", color: "var(--fenix-orange-9)" },
];

const cloudIcons = [Bot, Cloud, Code2, Database, Camera, FileCode, Smartphone, Globe2, Layers, Lock, Mail, Music2, Palette, Rocket, Search, Server, Sparkles, Terminal, Zap].map((Icon, index) => ({
  id: String(index),
  label: Icon.displayName ?? `Icona ${index + 1}`,
  icon: <Icon />,
}));

const tiles = Array.from({ length: 20 }, (_, index) => (
  <div key={index} className="flex aspect-[4/3] flex-col justify-end rounded-2xl p-3 text-caption font-medium text-white shadow-lg" style={{ background: `linear-gradient(135deg, oklch(0.65 0.18 ${(index * 37) % 360}), oklch(0.45 0.16 ${(index * 37 + 60) % 360}))` }}>
    Schermata {index + 1}
  </div>
));

export function EffectsCardsMore() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
      <Demo label="card-stack · si alterna da sola" className="flex min-h-64 items-center justify-center rounded-3xl border border-border px-6 pb-16 pt-10">
        <CardStack
          label="Testimonianze"
          className="w-full max-w-xs"
          items={quotes.map((quote) => ({
            id: quote.id,
            content: (
              <figure className="flex flex-col gap-3 p-5">
                <blockquote className="text-body-sm">“{quote.text}”</blockquote>
                <figcaption className="text-caption text-muted-foreground">
                  <span className="font-medium text-foreground">{quote.name}</span> · {quote.role}
                </figcaption>
              </figure>
            ),
          }))}
        />
      </Demo>
      <Demo label="pixel-card · passa il cursore" className="flex min-h-64 items-center justify-center rounded-3xl border border-border p-6">
        <PixelCard className="flex h-52 w-full max-w-xs flex-col items-center justify-center gap-2 text-center" >
          <Sparkles className="size-6 text-primary" aria-hidden="true" />
          <span className="text-body font-medium">Pixel card</span>
          <span className="text-footnote text-muted-foreground">I pixel si accendono dal centro</span>
        </PixelCard>
      </Demo>
      <Demo label="electric-border" className="flex min-h-64 items-center justify-center rounded-3xl border border-border bg-[oklch(0.13_0.02_262)] p-8">
        <ElectricBorder className="w-full max-w-xs">
          <div className="flex flex-col gap-1 rounded-[22px] bg-[oklch(0.17_0.02_262)] p-6 text-white">
            <span className="text-body font-semibold">Piano Turbo</span>
            <span className="text-footnote text-white/70">Il bordo crepita come una scarica elettrica.</span>
          </div>
        </ElectricBorder>
      </Demo>
      <Demo label="animated-tooltip · passa o usa Tab" className="flex min-h-64 items-center justify-center rounded-3xl border border-border p-6 pt-20">
        <AnimatedTooltip people={people} />
      </Demo>
      <Demo label="link-preview" className="flex min-h-64 items-center rounded-3xl border border-border p-6">
        <p className="text-body leading-relaxed">
          Leggi la guida al{" "}
          <LinkPreview
            href="/vetro"
            preview={{
              title: "Vetro che piega la luce",
              description: "Laboratorio, lente, dock e mockup in vetro liquido.",
              site: "fenix.example/vetro",
              art: <div className="size-full" style={{ background: "radial-gradient(at 30% 30%, oklch(0.62 0.22 262), transparent 55%), radial-gradient(at 70% 70%, oklch(0.7 0.21 340), transparent 55%), oklch(0.2 0.05 262)" }} />,
            }}
          >
            vetro di Fenix
          </LinkPreview>{" "}
          oppure apri il{" "}
          <LinkPreview
            href="/componenti/configuratore"
            preview={{
              title: "Configuratore dei componenti",
              description: "Prova ogni variante e copia il codice.",
              site: "fenix.example/configuratore",
              art: <div className="size-full" style={{ background: "linear-gradient(135deg, oklch(0.75 0.14 160), oklch(0.55 0.16 220))" }} />,
            }}
          >
            configuratore
          </LinkPreview>
          .
        </p>
      </Demo>
      <Demo label="icon-cloud · trascinala" className="flex min-h-64 items-center justify-center overflow-hidden rounded-3xl border border-border p-4">
        <IconCloud icons={cloudIcons} size={260} />
      </Demo>
      <div className="flex flex-col gap-2 md:col-span-2 lg:col-span-3">
        <span className="font-mono text-caption text-muted-foreground">marquee-3d</span>
        <div className="overflow-hidden rounded-3xl border border-border">
          <Marquee3d items={tiles} label="Schermate in scorrimento" className="h-[26rem]" />
        </div>
      </div>
    </div>
  );
}
