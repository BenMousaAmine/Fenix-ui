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
  { title: "Glass that bends light", text: "Refraction, dispersion and highlights computed in house.", hue: 262 },
  { title: "A theme in one click", text: "Pick your brand color and the whole system adapts.", hue: 330 },
  { title: "Tables without limits", text: "From a simple table to one with 28 columns.", hue: 190 },
  { title: "Springs everywhere", text: "Every movement uses the same physics.", hue: 75 },
  { title: "Ready for AI", text: "Chat, agents, voice and tools, already built.", hue: 150 },
];

function Label({ children }: { children: string }) {
  return <span className="font-mono text-caption text-muted-foreground">{children}</span>;
}

export function UiMedia() {
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-3">
        <Label>carousel · autoplay and arrows</Label>
        <Carousel autoplay={4000} loop label="What's new in Fenix">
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
        <Label>carousel · several cards at once</Label>
        <Carousel label="Products">
          <CarouselContent>
            {Array.from({ length: 8 }, (_, index) => (
              <CarouselItem key={index} className="basis-[46%] sm:basis-1/3">
                <div className="flex aspect-square flex-col justify-between rounded-2xl border border-border bg-card p-4">
                  <span className="size-10 rounded-xl" style={{ background: `oklch(0.75 0.14 ${index * 45})` }} />
                  <span className="text-body-sm font-medium">Product {index + 1}</span>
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
        <Label>file upload · images and PDFs up to 5 MB</Label>
        <FileUpload accept={["image/*", ".pdf"]} maxSize={5 * 1024 * 1024} maxFiles={6} hint="PNG, JPG or PDF, up to 5 MB. A file with “error” in its name simulates a server rejection." />
      </div>
    </div>
  );
}

const steps = [
  { title: "Account", description: "Email and password" },
  { title: "Company", description: "Name and industry" },
  { title: "Plan", description: "Choose how to pay" },
  { title: "Done", description: "Start working" },
];

const tree: Array<FileTreeNode> = [
  {
    id: "app",
    name: "app",
    children: [
      { id: "layout", name: "layout.tsx" },
      { id: "page", name: "page.tsx" },
      { id: "liquid-glass", name: "liquid-glass", children: [{ id: "liquid-glass-page", name: "page.tsx" }] },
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
            <Rating value={rating} onValueChange={setRating} allowHalf size="lg" label="Your rating" />
            <span className="text-body-sm tabular-nums text-muted-foreground">{rating.toLocaleString("en-US")} out of 5</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Rating defaultValue={4} size="sm" label="Quick rating" />
            <span className="flex items-center gap-2 text-body-sm">
              <Rating value={4.7} readOnly allowHalf size="sm" label="Customer average" />
              <span className="font-medium">4.7</span>
              <span className="text-muted-foreground">· 1,284 reviews</span>
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <Label>stepper</Label>
          <Stepper steps={steps} current={step} onStepClick={setStep} />
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0}>
              Back
            </Button>
            <Button size="sm" onClick={() => setStep((current) => Math.min(steps.length, current + 1))} disabled={step === steps.length}>
              Next
            </Button>
          </div>
        </div>
      </div>
      <div className="grid gap-10 lg:grid-cols-3">
        <div className="flex flex-col gap-4">
          <Label>stepper · vertical with error</Label>
          <Stepper steps={steps} current={2} status="error" orientation="vertical" />
        </div>
        <div className="flex flex-col gap-4">
          <Label>timeline</Label>
          <Timeline>
            <TimelineItem title="Version 2.4 released" time="today, 10:12 AM" tone="success" icon={<Rocket />}>
              Liquid glass, complete tables and the configurator.
            </TimelineItem>
            <TimelineItem title="Merged the dock branch" time="yesterday" tone="primary" icon={<GitMerge />} />
            <TimelineItem title="Fixed the tax calculation" time="Nov 28" tone="danger" icon={<Bug />}>
              Tax was being rounded twice.
            </TimelineItem>
            <TimelineItem title="New badge variants" time="Nov 26" icon={<Sparkles />} />
            <TimelineItem title="First customer in Canada" time="Nov 20" tone="warning" icon={<Star />} />
          </Timeline>
        </div>
        <div className="flex flex-col gap-4">
          <Label>file tree · arrows, Enter and Space</Label>
          <div className="rounded-2xl border border-border bg-card p-2">
            <FileTree items={tree} defaultExpanded={["app", "components", "ui"]} selected={file} onSelect={(node) => setFile(node.id)} label="Project files" />
          </div>
        </div>
      </div>
    </div>
  );
}
