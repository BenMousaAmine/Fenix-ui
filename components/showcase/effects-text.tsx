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
            Made for <Typewriter words={["designers", "developers", "teams"]} className="text-primary" />
          </span>
        </Tile>
        <Tile label="split-text · words and letters">
          <div className="flex flex-col gap-1">
            <SplitText text="Each word enters in turn" className="text-title" />
            <SplitText text="Letter by letter" by="chars" variant="mask" className="text-title text-primary" />
          </div>
        </Tile>
        <Tile label="gradient-text and shimmer">
          <div className="flex flex-col gap-2">
            <GradientText className="text-display-sm">Gradient</GradientText>
            <ShimmerText className="text-body">Thinking about the answer…</ShimmerText>
          </div>
        </Tile>
        <Tile label="rotating-words">
          <span className="text-title">
            Fast for{" "}
            <RotatingWords words={["fintech", "e-commerce", "SaaS", "AI"]} wordClassName="text-primary" />
          </span>
        </Tile>
        <Tile label="highlighter · marker, underline, circle">
          <p className="text-title">
            <Highlighter>Clear</Highlighter>, <Highlighter kind="underline" delay={0.3}>fast</Highlighter> and <Highlighter kind="circle" delay={0.6}>yours</Highlighter>.
          </p>
        </Tile>
        <Tile label="morphing-text">
          <MorphingText words={["Idea", "Draft", "Product", "Launch"]} className="text-display-sm" />
        </Tile>
        <Tile label="variable-weight · hover it">
          <VariableWeightText text="Variable weight" className="text-display-sm" />
        </Tile>
        <Tile label="roll-text · hover it">
          <RollText text="Learn more" className="text-display-sm" />
        </Tile>
        <Tile label="outline-text · hover it">
          <OutlineText text="OUTLINE" className="text-display-sm font-bold" />
        </Tile>
        <Tile label="circular-text">
          <CircularText text="Fenix UI · design system · " className="mx-auto text-foreground">
            <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">★</span>
          </CircularText>
        </Tile>
        <Tile label="box-reveal">
          <div className="flex flex-col gap-2">
            <BoxReveal>
              <span className="text-title">A block reveals the title</span>
            </BoxReveal>
            <BoxReveal delay={0.2} color="var(--chart-4)">
              <span className="text-body text-muted-foreground">and then the subtitle</span>
            </BoxReveal>
          </div>
        </Tile>
        <Tile label="masked-text · image inside the letters">
          <MaskedText image="url(/showcase/landscape.svg)" className="text-display-sm font-bold">
            Sunset
          </MaskedText>
        </Tile>
        <Tile label="sparkles-text">
          <SparklesText className="text-display-sm font-semibold">New</SparklesText>
        </Tile>
        <Tile label="split-flap · departure board">
          <SplitFlap text="DEPARTS 18:45" className="text-body" />
        </Tile>
        <Tile label="glitch-text">
          <GlitchText text="ERROR 404" className="text-display-sm font-bold" />
        </Tile>
        <Tile label="text-3d · hover it">
          <Text3D text="Fenix" className="text-display" />
        </Tile>
        <Tile label="focus-words">
          <FocusWords text="One word at a time" className="text-title" />
        </Tile>
        <Tile label="wavy-text · hover it">
          <WavyText text="A wave under the cursor" className="text-title" />
        </Tile>
        <Tile label="line-shadow-text">
          <LineShadowText text="Shadow" className="text-display font-bold" />
        </Tile>
        <Tile label="scramble-text · hover it">
          <ScrambleText text="ACCESS GRANTED" className="text-title" />
        </Tile>
        <Tile label="pixel-text · LED">
          <PixelText text="FENIX" cell={7} />
        </Tile>
      </div>
      <Tile label="particle-text · move the cursor over the letters">
        <ParticleText text="Particles" />
      </Tile>
      <Tile label="physics-letters · they fall and you can drag them">
        <PhysicsLetters text="Drag the letters" className="w-full" letterClassName="text-display-sm font-bold" />
      </Tile>
      <Tile label="text-on-path">
        <TextOnPath text="Fenix UI follows the curve" />
      </Tile>
      <div className="flex flex-col gap-3 rounded-3xl border border-border bg-card py-6">
        <span className="px-6 font-mono text-caption text-muted-foreground">kinetic-text · moves and tilts as you scroll</span>
        <KineticText text="Kinetic motion" className="text-display-lg font-bold tracking-tight" />
        <KineticText text="Scroll velocity" direction={-1} className="text-display-lg font-bold tracking-tight text-primary" />
      </div>
      <div className="rounded-3xl border border-border bg-card p-6">
        <span className="font-mono text-caption text-muted-foreground">scroll-color-text · words light up as you scroll</span>
        <ScrollColorText
          className="mt-4 max-w-3xl text-title-lg"
          text="A design system is not a collection of effects. It is a consistent way to move, to sit on a surface and to speak, one that stays the same from the landing page to the dashboard."
        />
      </div>
    </div>
  );
}
