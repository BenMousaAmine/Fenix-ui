"use client";

import { useRef, type ReactNode } from "react";
import { Bot, Database, Mail, MessageSquare, Sparkles, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedBeam } from "@/registry/fenix-ui/effects/animated-beam";
import { Aurora } from "@/registry/fenix-ui/effects/aurora";
import { Globe } from "@/registry/fenix-ui/effects/globe";
import { Grain } from "@/registry/fenix-ui/effects/grain";
import { Lamp } from "@/registry/fenix-ui/effects/lamp";
import { MeshGradient } from "@/registry/fenix-ui/effects/mesh-gradient";
import { Meteors } from "@/registry/fenix-ui/effects/meteors";
import { Particles } from "@/registry/fenix-ui/effects/particles";
import { Pattern, RetroGrid } from "@/registry/fenix-ui/effects/pattern";
import { Ripple } from "@/registry/fenix-ui/effects/ripple";
import { ShaderBackground } from "@/registry/fenix-ui/effects/shader-background";

function Frame({ label, className, children, dark = false, wide = false }: { label: string; className?: string; children?: ReactNode; dark?: boolean; wide?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-2", wide && "lg:col-span-2")}>
      <span className="font-mono text-caption text-muted-foreground">{label}</span>
      <div className={cn("relative isolate flex h-60 items-center justify-center overflow-hidden rounded-3xl border border-border", dark && "border-transparent text-white", className)}>{children}</div>
    </div>
  );
}

function Node({ refProp, children }: { refProp: React.RefObject<HTMLDivElement | null>; children: ReactNode }) {
  return (
    <div ref={refProp} className="relative z-10 flex size-12 items-center justify-center rounded-2xl border border-border bg-card shadow-md [&_svg]:size-5">
      {children}
    </div>
  );
}

function BeamDemo() {
  const container = useRef<HTMLDivElement>(null);
  const center = useRef<HTMLDivElement>(null);
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const c = useRef<HTMLDivElement>(null);
  const d = useRef<HTMLDivElement>(null);
  return (
    <div ref={container} className="relative flex size-full items-center justify-between px-10">
      <div className="flex flex-col gap-8">
        <Node refProp={a}>
          <Mail />
        </Node>
        <Node refProp={b}>
          <MessageSquare />
        </Node>
      </div>
      <Node refProp={center}>
        <Sparkles className="text-primary" />
      </Node>
      <div className="flex flex-col gap-8">
        <Node refProp={c}>
          <Database />
        </Node>
        <Node refProp={d}>
          <Bot />
        </Node>
      </div>
      <AnimatedBeam containerRef={container} fromRef={a} toRef={center} curvature={30} />
      <AnimatedBeam containerRef={container} fromRef={b} toRef={center} curvature={-30} delay={0.6} />
      <AnimatedBeam containerRef={container} fromRef={center} toRef={c} curvature={30} delay={1.2} />
      <AnimatedBeam containerRef={container} fromRef={center} toRef={d} curvature={-30} delay={1.8} />
    </div>
  );
}

export function EffectsBackgrounds() {
  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Frame label="mesh-gradient · CSS" className="border-transparent">
          <MeshGradient className="absolute inset-0" />
          <span className="relative text-title-sm text-white">Mesh gradient</span>
        </Frame>
        <Frame label="shader-background · mesh (WebGL)" dark>
          <ShaderBackground className="absolute inset-0" />
          <span className="relative text-title-sm">Shader mesh</span>
        </Frame>
        <Frame label="shader-background · grain-wave" dark>
          <ShaderBackground className="absolute inset-0" shader="grain-wave" />
          <span className="relative text-title-sm">Shader grain</span>
        </Frame>
        <Frame label="aurora">
          <Aurora className="absolute inset-0" />
          <span className="relative text-title-sm">Aurora</span>
        </Frame>
        <Frame label="pattern · dots, grid, lines, cross">
          <div className="grid size-full grid-cols-2 grid-rows-2">
            {(["dots", "grid", "lines", "cross"] as const).map((variant) => (
              <div key={variant} className="relative isolate flex items-center justify-center border-border text-footnote text-muted-foreground odd:border-r [&:nth-child(-n+2)]:border-b">
                <Pattern variant={variant} size={variant === "lines" ? 10 : 18} fade="none" />
                {variant}
              </div>
            ))}
          </div>
        </Frame>
        <Frame label="retro-grid">
          <RetroGrid />
          <span className="relative -mt-16 text-title-sm">Retro grid</span>
        </Frame>
        <Frame label="particles · attratte dal cursore" className="bg-fenix-gray-1">
          <Particles />
          <span className="relative text-title-sm">Particelle</span>
        </Frame>
        <Frame label="meteors" className="bg-fenix-gray-1">
          <Meteors />
          <span className="relative text-title-sm">Meteore</span>
        </Frame>
        <Frame label="ripple">
          <Ripple />
          <span className="relative flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow">
            <Zap className="size-6" />
          </span>
        </Frame>
        <Frame label="grain · su un gradiente" className="border-transparent" dark>
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, oklch(0.55 0.23 262), oklch(0.6 0.22 340))" }} />
          <Grain opacity={0.35} />
          <span className="relative z-20 text-title-sm">Grana</span>
        </Frame>
        <Frame label="animated-beam · integrazioni" wide>
          <BeamDemo />
        </Frame>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-caption text-muted-foreground">lamp</span>
          <Lamp className="h-80 rounded-3xl">
            <h3 className="text-center text-display-sm text-balance text-fenix-gray-12">Luce dall&apos;alto</h3>
          </Lamp>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-mono text-caption text-muted-foreground">globe · trascina per ruotare</span>
          <div className="flex h-80 items-center justify-center overflow-hidden rounded-3xl border border-border">
            <Globe className="max-w-80" />
          </div>
        </div>
      </div>
    </div>
  );
}
