"use client";

import type { ReactNode } from "react";
import { CreditCard, Sparkles } from "lucide-react";
import { Card } from "@/registry/fenix-ui/ui/card";
import { BorderBeam } from "@/registry/fenix-ui/effects/border-beam";
import { DirectionAwareCard } from "@/registry/fenix-ui/effects/direction-aware-card";
import { EncryptedCard } from "@/registry/fenix-ui/effects/encrypted-card";
import { GlowCard } from "@/registry/fenix-ui/effects/glow-card";
import { GradientBorder } from "@/registry/fenix-ui/effects/gradient-border";
import { HoloCard } from "@/registry/fenix-ui/effects/holo-card";
import { MagicCard } from "@/registry/fenix-ui/effects/magic-card";
import { ScrambleText } from "@/registry/fenix-ui/effects/scramble-text";
import { ShineCard } from "@/registry/fenix-ui/effects/shine-card";
import { SpotlightCard } from "@/registry/fenix-ui/effects/spotlight-card";
import { TiltCard } from "@/registry/fenix-ui/effects/tilt-card";
import { WobbleCard } from "@/registry/fenix-ui/effects/wobble-card";

function Body({ tag, title, text }: { tag: string; title: string; text: string }) {
  return (
    <div className="flex h-full flex-col justify-end gap-1 p-5">
      <span className="font-mono text-caption text-muted-foreground">{tag}</span>
      <span className="text-title-sm">{title}</span>
      <span className="text-body-sm text-muted-foreground">{text}</span>
    </div>
  );
}

function Tile({ children }: { children: ReactNode }) {
  return <div className="h-52">{children}</div>;
}

export function EffectsCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <Tile>
        <Card interactive className="h-full gap-0 py-0">
          <Body tag="card interactive" title="Lifts" text="A deeper shadow with the snappy spring." />
        </Card>
      </Tile>
      <Tile>
        <TiltCard className="h-full">
          <Body tag="tilt-card" title="Tilts" text="Follows the pointer with a glint of light." />
        </TiltCard>
      </Tile>
      <Tile>
        <SpotlightCard className="h-full">
          <Body tag="spotlight-card" title="Light that follows" text="An accent-colored glow under the cursor." />
        </SpotlightCard>
      </Tile>
      <Tile>
        <GradientBorder className="h-full" trigger="hover">
          <Body tag="gradient-border" title="Spinning border" text="A conic gradient that starts on hover." />
        </GradientBorder>
      </Tile>
      <Tile>
        <Card className="relative h-full gap-0 py-0">
          <BorderBeam />
          <Body tag="border-beam" title="Border beam" text="A light travels along the outline." />
        </Card>
      </Tile>
      <Tile>
        <GlowCard className="h-full">
          <Body tag="glow-card" title="Glow" text="A colored glow appears around it." />
        </GlowCard>
      </Tile>
      <Tile>
        <MagicCard className="h-full">
          <Body tag="magic-card" title="Border that lights up" text="The border lights up near the cursor." />
        </MagicCard>
      </Tile>
      <Tile>
        <ShineCard className="h-full">
          <Body tag="shine-card" title="Shine" text="A strip of light sweeps across the card." />
        </ShineCard>
      </Tile>
      <Tile>
        <HoloCard className="h-full">
          <div className="flex h-full flex-col justify-between p-5">
            <div className="flex items-center justify-between">
              <span className="font-semibold">Fenix Card</span>
              <CreditCard className="size-5 opacity-80" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-body tracking-[0.2em]">4242 •••• •••• 0026</span>
              <span className="text-caption opacity-70">holo-card · foil that shifts with the angle</span>
            </div>
          </div>
        </HoloCard>
      </Tile>
      <Tile>
        <EncryptedCard className="h-full">
          <div className="flex h-full flex-col justify-end gap-1 p-5">
            <span className="font-mono text-caption text-muted-foreground">encrypted-card</span>
            <ScrambleText text="ENCRYPTION ON" className="text-title-sm" />
            <span className="text-body-sm text-muted-foreground">Random characters under the cursor and a title that scrambles.</span>
          </div>
        </EncryptedCard>
      </Tile>
      <Tile>
        <WobbleCard className="h-full">
          <Body tag="wobble-card" title="Elastic" text="Follows the pointer with the delight spring." />
        </WobbleCard>
      </Tile>
      <Tile>
        <DirectionAwareCard
          className="h-full"
          overlay={
            <div className="flex size-full flex-col justify-end gap-1 bg-primary p-5 text-primary-foreground">
              <Sparkles className="size-5" />
              <span className="text-title-sm">Entered from the right side</span>
            </div>
          }
        >
          <Body tag="direction-aware-card" title="Directional hover" text="The overlay enters from the side you come from." />
        </DirectionAwareCard>
      </Tile>
    </div>
  );
}
