"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Blocks, BookOpen, Box, Droplet, LayoutTemplate, Sparkles, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import { Preview } from "@/components/showcase/colors";
import { CopyCommand } from "@/components/showcase/copy-command";
import { WallpaperCanvas } from "@/components/showcase/glass-desktop";
import { GlassMockups } from "@/components/showcase/glass-mockups";
import { templates } from "@/components/showcase/templates-meta";
import { GlassNotifications, type GlassNotification } from "@/registry/fenix-ui/blocks/glass-notifications";
import { GlassWeatherWidget } from "@/registry/fenix-ui/blocks/glass-widgets";
import { ThemePanel } from "@/registry/fenix-ui/components/theme-customizer";
import { GradientText } from "@/registry/fenix-ui/effects/gradient-text";
import { Pattern } from "@/registry/fenix-ui/effects/pattern";
import { useLiquidGlass } from "@/registry/fenix-ui/hooks/use-liquid-glass";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";

type LandingProps = {
  counts: { components: number; blocks: number; effects: number; screens: number };
};

const glassNotifications: ReadonlyArray<GlassNotification> = [
  { id: "l1", app: "Fenix UI", icon: <Droplet />, tile: "from-[oklch(0.72_0.15_240)] to-[oklch(0.55_0.2_262)] text-white", title: "Liquid Glass is on", body: "Bars, menus and controls bend the light, content stays readable.", time: "now" },
];

function LandingSection({ id, eyebrow, title, description, children, className }: { id: string; eyebrow: string; title: string; description: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("border-t border-border py-20", className)}>
      <div className="mx-auto max-w-content px-[var(--fenix-gutter)]">
        <p className="font-mono text-caption uppercase tracking-widest text-primary">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-2 max-w-[24ch] text-title-lg text-balance">
          {title}
        </h2>
        <p className="mt-3 max-w-prose text-body-lg text-muted-foreground">{description}</p>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function GlassTeaser() {
  const [glass, setGlass] = useLiquidGlass();
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="flex flex-col gap-5">
        <ul className="flex flex-col gap-3 text-body text-muted-foreground">
          <li>Real refraction at the edges, computed for each element.</li>
          <li>A calm content layer and a glass layer that floats on top.</li>
          <li>Solid fallbacks for less transparency and more contrast.</li>
        </ul>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => setGlass({ enabled: !glass.enabled })} className={buttonVariants({ size: "lg", shape: "pill" })}>
            <Droplet className={glass.enabled ? "fill-current" : undefined} aria-hidden="true" />
            {glass.enabled ? "Turn off Liquid Glass" : "Turn on everywhere"}
          </button>
          <Link href="/liquid-glass" className={buttonVariants({ size: "lg", shape: "pill", variant: "outline" })}>
            See the material
          </Link>
        </div>
      </div>
      <div className="relative isolate flex flex-col gap-4 overflow-hidden rounded-[2rem] p-5 shadow-xl sm:p-6">
        <WallpaperCanvas kind="aurora" className="absolute inset-0 -z-10 size-full" />
        <GlassNotifications notifications={glassNotifications} className="max-w-none" />
        <GlassWeatherWidget className="max-w-none" />
      </div>
    </div>
  );
}

export function Landing({ counts }: LandingProps) {
  const areas = [
    { href: "/components", icon: <Box />, count: counts.components, label: "Components", text: "Buttons, fields, menus, tables, overlays: every single piece, with all its variants." },
    { href: "/blocks", icon: <Blocks />, count: counts.blocks, label: "Blocks", text: "Heroes, pricing, settings, checkout, dashboards: whole sections, ready to drop in." },
    { href: "/templates", icon: <LayoutTemplate />, count: templates.length + counts.screens + 1, label: "Templates", text: `${templates.length} sites, ${counts.screens} app screens and a dashboard you can open and switch around.` },
    { href: "/effects", icon: <Sparkles />, count: counts.effects, label: "Effects", text: "Motion, backgrounds, text and pointer effects that respect reduced motion." },
    { href: "/liquid-glass", icon: <Droplet />, count: null, label: "Liquid Glass", text: "The material of iOS and macOS, with real refraction and solid fallbacks." },
  ];

  return (
    <>
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
        <Pattern variant="grid" size={48} fade="radial" className="-z-10 opacity-60" />
        <div className="mx-auto flex max-w-content flex-col items-center px-[var(--fenix-gutter)] pb-20 pt-20 text-center sm:pt-28">
          <p className="rounded-full border border-border bg-card px-3 py-1 text-footnote text-muted-foreground shadow-xs">React · Tailwind CSS 4 · shadcn registry</p>
          <h1 id="hero-title" className="mt-6 max-w-[16ch] text-display text-balance">
            Build apps that feel like <GradientText>iOS and macOS</GradientText>
          </h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            Fenix UI is a design system with tokens, {counts.components} components, {counts.blocks} blocks, complete templates and real liquid glass. Copy any piece into your project with one command, then make it yours.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/components" className={buttonVariants({ size: "lg", shape: "pill" })}>
              Explore components
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/docs" className={buttonVariants({ size: "lg", shape: "pill", variant: "outline" })}>
              <BookOpen aria-hidden="true" />
              Read the docs
            </Link>
          </div>
          <div className="mt-6 flex justify-center">
            <CopyCommand command="npx shadcn add @fenix-ui/base" />
          </div>
        </div>
      </section>

      <LandingSection id="inside" eyebrow="What's inside" title="Everything you need, in one place" description="One rule tells you where to look: a single piece in Components, a section in Blocks, a whole site or app in Templates.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {areas.map((area) => (
            <li key={area.href}>
              <Link href={area.href} className="group flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-5 transition-[translate,box-shadow] duration-[var(--fenix-duration-snappy)] ease-spring hover:-translate-y-0.5 hover:shadow-md">
                <span className="flex items-center justify-between text-primary [&_svg]:size-5">
                  {area.icon}
                  <ArrowRight className="text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  {area.count !== null && <span className="text-title tabular-nums">{area.count}</span>}
                  <span className="text-body font-semibold">{area.label}</span>
                </span>
                <span className="text-footnote text-muted-foreground">{area.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </LandingSection>

      <LandingSection id="apps" eyebrow="Templates" title="Complete apps, running live" description="Not screenshots: real templates inside the mockups. Open any of them full screen and switch template, page and device from one toolbar.">
        <GlassMockups />
        <ul className="mt-10 flex flex-wrap gap-2">
          {templates.map((template) => (
            <li key={template.slug}>
              <Link href={`/templates/${template.slug}`} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-footnote transition-colors hover:bg-accent">
                <span aria-hidden="true" className="size-2 rounded-full" style={{ background: `oklch(0.65 0.16 ${template.hue})` }} />
                {template.title}
                <span className="text-muted-foreground">· {template.kind}</span>
              </Link>
            </li>
          ))}
        </ul>
      </LandingSection>

      <LandingSection id="theme" eyebrow="Theming" title="Make it yours in a minute" description="Pick a color, a gray family, corners and a font. The whole library follows, in light and dark, and you copy the CSS when you are done.">
        <div className="grid items-start gap-6 lg:grid-cols-[22rem_minmax(0,1fr)]">
          <div className="rounded-3xl border border-border bg-card p-5">
            <ThemePanel />
          </div>
          <div className="lg:sticky lg:top-24">
            <Preview />
          </div>
        </div>
      </LandingSection>

      <LandingSection id="glass" eyebrow="Liquid Glass" title="Glass that bends light" description="Turn it on and every page of the library becomes glass, or use the material on a single component.">
        <GlassTeaser />
      </LandingSection>

      <LandingSection id="agents" eyebrow="For developers and agents" title="Built for shadcn and Claude Code" description="Every item is a shadcn registry item. You own the code, and any agent that can run the shadcn CLI can install it for you.">
        <ol className="grid gap-4 lg:grid-cols-3">
          {[
            { title: "Add the registry", text: "One entry in components.json.", code: '"@fenix-ui": "https://REGISTRY_HOST/r/{name}.json"' },
            { title: "Install anything", text: "Components, blocks and templates by name.", code: "npx shadcn add @fenix-ui/pricing-table" },
            { title: "Or just ask", text: "In Claude Code, describe what you need.", code: "Add the Fenix pricing table to my landing page" },
          ].map((step, index) => (
            <li key={step.title} className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-5">
              <span className="flex items-center gap-2 text-body font-semibold">
                <span className="flex size-7 items-center justify-center rounded-full bg-primary text-caption text-primary-foreground">{index + 1}</span>
                {step.title}
              </span>
              <span className="text-body-sm text-muted-foreground">{step.text}</span>
              <code className="flex items-start gap-2 rounded-xl bg-muted px-3 py-2 font-mono text-caption text-foreground">
                <Terminal className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="min-w-0 break-all">{step.code}</span>
              </code>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-footnote text-muted-foreground">
          The public registry is not published yet.{" "}
          <Link href="/docs/installation" className="font-medium text-foreground underline-offset-4 hover:underline">
            See the installation guide
          </Link>
          .
        </p>
      </LandingSection>
    </>
  );
}

const footerColumns = [
  {
    title: "Docs",
    links: [
      { label: "Introduction", href: "/docs" },
      { label: "Installation", href: "/docs/installation" },
      { label: "Theming", href: "/docs/theming" },
      { label: "Liquid Glass", href: "/docs/liquid-glass" },
      { label: "Accessibility", href: "/docs/accessibility" },
      { label: "Foundations", href: "/docs/foundations" },
    ],
  },
  {
    title: "Library",
    links: [
      { label: "Components", href: "/components" },
      { label: "Tables", href: "/components/tables" },
      { label: "Blocks", href: "/blocks" },
      { label: "Glass blocks", href: "/blocks/glass" },
      { label: "Effects", href: "/effects" },
      { label: "Liquid Glass", href: "/liquid-glass" },
    ],
  },
  {
    title: "Templates",
    links: [...templates.map((template) => ({ label: template.title, href: `/templates/${template.slug}` })), { label: "App screens", href: "/templates#screens" }],
  },
];

export function LandingFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-content gap-10 px-[var(--fenix-gutter)] py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <span className="text-body font-semibold">
            Fenix <span className="text-primary">UI</span>
          </span>
          <p className="max-w-[32ch] text-footnote text-muted-foreground">A design system for apps that feel like iOS and macOS. Version 0.1.</p>
        </div>
        {footerColumns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="flex flex-col gap-2">
            <p className="text-caption font-semibold uppercase tracking-wider text-muted-foreground">{column.title}</p>
            {column.links.map((link) => (
              <Link key={link.href} href={link.href} className="text-footnote text-muted-foreground transition-colors hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
    </footer>
  );
}
