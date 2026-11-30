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
  { id: "1", name: "Julia Ross", role: "Design lead, Orbit", text: "The glass saved us weeks: it is accessible out of the box and works everywhere." },
  { id: "2", name: "Marcus Brown", role: "CTO, Paper", text: "The 28-column tables turn into cards on phones by themselves. Incredible." },
  { id: "3", name: "Sarah Collins", role: "Founder, Lumen", text: "We changed our brand color and the whole product adapted in a second." },
  { id: "4", name: "Lucas Gray", role: "Frontend, Nimbus", text: "The springs are the same everywhere: the product feels like one person made it." },
];

const people = [
  { id: "jr", name: "Julia Ross", role: "Design", initials: "JR", color: "var(--fenix-blue-9)" },
  { id: "mb", name: "Marcus Brown", role: "Engineering", initials: "MB", color: "var(--fenix-purple-9)" },
  { id: "sc", name: "Sarah Collins", role: "Product", initials: "SC", color: "var(--fenix-pink-9)" },
  { id: "lg", name: "Lucas Gray", role: "Data", initials: "LG", color: "var(--fenix-teal-9)" },
  { id: "hf", name: "Helen Ford", role: "Sales", initials: "HF", color: "var(--fenix-orange-9)" },
];

const cloudIcons = [Bot, Cloud, Code2, Database, Camera, FileCode, Smartphone, Globe2, Layers, Lock, Mail, Music2, Palette, Rocket, Search, Server, Sparkles, Terminal, Zap].map((Icon, index) => ({
  id: String(index),
  label: Icon.displayName ?? `Icon ${index + 1}`,
  icon: <Icon />,
}));

const tiles = Array.from({ length: 20 }, (_, index) => (
  <div key={index} className="flex aspect-[4/3] flex-col justify-end rounded-2xl p-3 text-caption font-medium text-white shadow-lg" style={{ background: `linear-gradient(135deg, oklch(0.65 0.18 ${(index * 37) % 360}), oklch(0.45 0.16 ${(index * 37 + 60) % 360}))` }}>
    Screen {index + 1}
  </div>
));

export function EffectsCardsMore() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
      <Demo label="card-stack · rotates on its own" className="flex min-h-64 items-center justify-center rounded-3xl border border-border px-6 pb-16 pt-10">
        <CardStack
          label="Testimonials"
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
      <Demo label="pixel-card · hover it" className="flex min-h-64 items-center justify-center rounded-3xl border border-border p-6">
        <PixelCard className="flex h-52 w-full max-w-xs flex-col items-center justify-center gap-2 text-center" >
          <Sparkles className="size-6 text-primary" aria-hidden="true" />
          <span className="text-body font-medium">Pixel card</span>
          <span className="text-footnote text-muted-foreground">Pixels light up from the center</span>
        </PixelCard>
      </Demo>
      <Demo label="electric-border" className="flex min-h-64 items-center justify-center rounded-3xl border border-border bg-[oklch(0.13_0.02_262)] p-8">
        <ElectricBorder className="w-full max-w-xs">
          <div className="flex flex-col gap-1 rounded-[22px] bg-[oklch(0.17_0.02_262)] p-6 text-white">
            <span className="text-body font-semibold">Turbo plan</span>
            <span className="text-footnote text-white/70">The border crackles like an electric discharge.</span>
          </div>
        </ElectricBorder>
      </Demo>
      <Demo label="animated-tooltip · hover or use Tab" className="flex min-h-64 items-center justify-center rounded-3xl border border-border p-6 pt-20">
        <AnimatedTooltip people={people} />
      </Demo>
      <Demo label="link-preview" className="flex min-h-64 items-center rounded-3xl border border-border p-6">
        <p className="text-body leading-relaxed">
          Read the guide to{" "}
          <LinkPreview
            href="/liquid-glass"
            preview={{
              title: "Glass that bends light",
              description: "Lab, lens, dock and mockups in liquid glass.",
              site: "fenix.example/liquid-glass",
              art: <div className="size-full" style={{ background: "radial-gradient(at 30% 30%, oklch(0.62 0.22 262), transparent 55%), radial-gradient(at 70% 70%, oklch(0.7 0.21 340), transparent 55%), oklch(0.2 0.05 262)" }} />,
            }}
          >
            Fenix liquid glass
          </LinkPreview>{" "}
          or open the{" "}
          <LinkPreview
            href="/components/configurator"
            preview={{
              title: "Component configurator",
              description: "Try every variant and copy the code.",
              site: "fenix.example/configurator",
              art: <div className="size-full" style={{ background: "linear-gradient(135deg, oklch(0.75 0.14 160), oklch(0.55 0.16 220))" }} />,
            }}
          >
            configurator
          </LinkPreview>
          .
        </p>
      </Demo>
      <Demo label="icon-cloud · drag it" className="flex min-h-64 items-center justify-center overflow-hidden rounded-3xl border border-border p-4">
        <IconCloud icons={cloudIcons} size={260} />
      </Demo>
      <div className="flex flex-col gap-2 md:col-span-2 lg:col-span-3">
        <span className="font-mono text-caption text-muted-foreground">marquee-3d</span>
        <div className="overflow-hidden rounded-3xl border border-border">
          <Marquee3d items={tiles} label="Scrolling screens" className="h-[26rem]" />
        </div>
      </div>
    </div>
  );
}
