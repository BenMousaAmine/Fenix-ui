"use client";

import type { ReactNode } from "react";
import { BoxReveal } from "@/registry/fenix-ui/effects/box-reveal";
import { CircularText } from "@/registry/fenix-ui/effects/circular-text";
import { FocusWords } from "@/registry/fenix-ui/effects/focus-words";
import { GlitchText } from "@/registry/fenix-ui/effects/glitch-text";
import { GradientText } from "@/registry/fenix-ui/effects/gradient-text";
import { Highlighter } from "@/registry/fenix-ui/effects/highlighter";
import { KineticText } from "@/registry/fenix-ui/effects/kinetic-text";
import { LineShadowText } from "@/registry/fenix-ui/effects/line-shadow-text";
import { MaskedText } from "@/registry/fenix-ui/effects/masked-text";
import { MorphingText } from "@/registry/fenix-ui/effects/morphing-text";
import { OutlineText } from "@/registry/fenix-ui/effects/outline-text";
import { ParticleText } from "@/registry/fenix-ui/effects/particle-text";
import { PhysicsLetters } from "@/registry/fenix-ui/effects/physics-letters";
import { PixelText } from "@/registry/fenix-ui/effects/pixel-text";
import { RollText } from "@/registry/fenix-ui/effects/roll-text";
import { RotatingWords } from "@/registry/fenix-ui/effects/rotating-words";
import { ScrambleText } from "@/registry/fenix-ui/effects/scramble-text";
import { ScrollColorText } from "@/registry/fenix-ui/effects/scroll-color-text";
import { ShimmerText } from "@/registry/fenix-ui/effects/shimmer-text";
import { SparklesText } from "@/registry/fenix-ui/effects/sparkles-text";
import { SplitFlap } from "@/registry/fenix-ui/effects/split-flap";
import { SplitText } from "@/registry/fenix-ui/effects/split-text";
import { Text3D } from "@/registry/fenix-ui/effects/text-3d";
import { TextOnPath } from "@/registry/fenix-ui/effects/text-on-path";
import { Typewriter } from "@/registry/fenix-ui/effects/typewriter";
import { VariableWeightText } from "@/registry/fenix-ui/effects/variable-weight-text";
import { WavyText } from "@/registry/fenix-ui/effects/wavy-text";

function Tile({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 rounded-3xl border border-border bg-card p-6 ${className ?? ""}`}>
      <span className="font-mono text-caption text-muted-foreground">{label}</span>
      <div className="flex min-h-24 flex-1 items-center">{children}</div>
    </div>
  );
}

export function EffectsText() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Tile label="typewriter">
          <span className="text-title">
            Pensato per <Typewriter words={["designer", "sviluppatori", "team"]} className="text-primary" />
          </span>
        </Tile>
        <Tile label="split-text · parole e lettere">
          <div className="flex flex-col gap-1">
            <SplitText text="Ogni parola entra a turno" className="text-title" />
            <SplitText text="Lettera per lettera" by="chars" variant="mask" className="text-title text-primary" />
          </div>
        </Tile>
        <Tile label="gradient-text e shimmer">
          <div className="flex flex-col gap-2">
            <GradientText className="text-display-sm">Gradiente</GradientText>
            <ShimmerText className="text-body">Sto pensando alla risposta…</ShimmerText>
          </div>
        </Tile>
        <Tile label="rotating-words">
          <span className="text-title">
            Veloce per{" "}
            <RotatingWords words={["fintech", "e-commerce", "SaaS", "AI"]} wordClassName="text-primary" />
          </span>
        </Tile>
        <Tile label="highlighter · evidenziatore, sottolineatura, cerchio">
          <p className="text-title">
            <Highlighter>Chiaro</Highlighter>, <Highlighter kind="underline" delay={0.3}>veloce</Highlighter> e <Highlighter kind="circle" delay={0.6}>tuo</Highlighter>.
          </p>
        </Tile>
        <Tile label="morphing-text">
          <MorphingText words={["Idea", "Bozza", "Prodotto", "Lancio"]} className="text-display-sm" />
        </Tile>
        <Tile label="variable-weight · passa sopra">
          <VariableWeightText text="Peso variabile" className="text-display-sm" />
        </Tile>
        <Tile label="roll-text · passa sopra">
          <RollText text="Scopri di più" className="text-display-sm" />
        </Tile>
        <Tile label="outline-text · passa sopra">
          <OutlineText text="CONTORNO" className="text-display-sm font-bold" />
        </Tile>
        <Tile label="circular-text">
          <CircularText text="Fenix UI · design system · " className="mx-auto text-foreground">
            <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">★</span>
          </CircularText>
        </Tile>
        <Tile label="box-reveal">
          <div className="flex flex-col gap-2">
            <BoxReveal>
              <span className="text-title">Un blocco scopre il titolo</span>
            </BoxReveal>
            <BoxReveal delay={0.2} color="var(--chart-4)">
              <span className="text-body text-muted-foreground">e poi il sottotitolo</span>
            </BoxReveal>
          </div>
        </Tile>
        <Tile label="masked-text · immagine nelle lettere">
          <MaskedText image="url(/showcase/landscape.svg)" className="text-display-sm font-bold">
            Tramonto
          </MaskedText>
        </Tile>
        <Tile label="sparkles-text">
          <SparklesText className="text-display-sm font-semibold">Novità</SparklesText>
        </Tile>
        <Tile label="split-flap · tabellone">
          <SplitFlap text="PARTENZA 18:45" className="text-body" />
        </Tile>
        <Tile label="glitch-text">
          <GlitchText text="ERRORE 404" className="text-display-sm font-bold" />
        </Tile>
        <Tile label="text-3d · passa sopra">
          <Text3D text="Fenix" className="text-display" />
        </Tile>
        <Tile label="focus-words">
          <FocusWords text="Una parola alla volta" className="text-title" />
        </Tile>
        <Tile label="wavy-text · passa sopra">
          <WavyText text="Onda sotto il cursore" className="text-title" />
        </Tile>
        <Tile label="line-shadow-text">
          <LineShadowText text="Ombra" className="text-display font-bold" />
        </Tile>
        <Tile label="scramble-text · passa sopra">
          <ScrambleText text="ACCESSO CONSENTITO" className="text-title" />
        </Tile>
        <Tile label="pixel-text · LED">
          <PixelText text="FENIX" cell={7} />
        </Tile>
      </div>
      <Tile label="particle-text · passa il cursore sulle lettere">
        <ParticleText text="Particelle" />
      </Tile>
      <Tile label="physics-letters · cadono e si trascinano">
        <PhysicsLetters text="Trascina le lettere" className="w-full" letterClassName="text-display-sm font-bold" />
      </Tile>
      <Tile label="text-on-path">
        <TextOnPath text="Fenix UI segue la curva" />
      </Tile>
      <div className="flex flex-col gap-3 rounded-3xl border border-border bg-card py-6">
        <span className="px-6 font-mono text-caption text-muted-foreground">kinetic-text · si muove e si inclina con lo scroll</span>
        <KineticText text="Movimento cinetico" className="text-display-lg font-bold tracking-tight" />
        <KineticText text="Velocità dello scroll" direction={-1} className="text-display-lg font-bold tracking-tight text-primary" />
      </div>
      <div className="rounded-3xl border border-border bg-card p-6">
        <span className="font-mono text-caption text-muted-foreground">scroll-color-text · le parole si accendono mentre scorri</span>
        <ScrollColorText
          className="mt-4 max-w-3xl text-title-lg"
          text="Un design system non è una raccolta di effetti. È un modo coerente di muoversi, di stare in superficie e di parlare, che resta uguale dalla landing alla dashboard."
        />
      </div>
    </div>
  );
}
