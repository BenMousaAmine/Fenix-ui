"use client";

import { useState } from "react";
import { Bell, Camera, Flashlight, MessageCircle } from "lucide-react";
import { WallpaperCanvas } from "@/components/showcase/glass-desktop";
import { TemplateShell, TemplateView } from "@/components/showcase/template-views";
import { GlassNowPlaying } from "@/registry/fenix-ui/blocks/glass-now-playing";
import { LaptopMockup } from "@/registry/fenix-ui/blocks/laptop-mockup";
import { PhoneMockup } from "@/registry/fenix-ui/blocks/phone-mockup";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

const choices = [
  { value: "startup", label: "Startup" },
  { value: "bank", label: "Bank" },
  { value: "store", label: "Store" },
] as const;

type Choice = (typeof choices)[number]["value"];

function TemplateScreen({ slug }: { slug: Choice }) {
  return (
    <TemplateShell template={slug} base={`/templates/${slug}`}>
      <TemplateView template={slug} path="/" />
    </TemplateShell>
  );
}

const notices = [
  { icon: <MessageCircle className="size-4" aria-hidden="true" />, app: "Messages", title: "Emma", text: "Just saw the new dock, it looks amazing", when: "now", color: "bg-success text-success-foreground" },
  { icon: <Bell className="size-4" aria-hidden="true" />, app: "Calendar", title: "Design review", text: "In 10 minutes · Glass room", when: "5 min", color: "bg-destructive text-destructive-foreground" },
];

function LockScreen() {
  return (
    <div className="relative flex h-full flex-col items-center gap-5 px-5 pb-8 pt-16 text-white">
      <WallpaperCanvas kind="aurora" className="absolute inset-0 -z-10 size-full" />
      <div className="flex flex-col items-center">
        <span className="text-body font-medium text-white/85">Monday, November 30</span>
        <span className="text-[5.5rem] font-semibold leading-none tracking-tight tabular-nums">9:41</span>
      </div>
      <div className="mt-6 flex w-full flex-col gap-2.5">
        {notices.map((notice) => (
          <GlassSurface key={notice.title} radius={22} optics={{ thickness: 16, bevel: 14, frost: 3, tint: 0.2 }} className="flex items-start gap-3 p-3 text-foreground">
            <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${notice.color}`}>{notice.icon}</span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="flex items-center justify-between text-caption text-foreground">
                {notice.app}
                <span>{notice.when}</span>
              </span>
              <span className="text-body-sm font-semibold">{notice.title}</span>
              <span className="text-footnote text-foreground">{notice.text}</span>
            </span>
          </GlassSurface>
        ))}
      </div>
      <GlassNowPlaying className="mt-auto text-foreground" />
      <div className="flex w-full justify-between px-6">
        {[Flashlight, Camera].map((Icon, index) => (
          <GlassSurface key={index} radius={26} optics={{ thickness: 14, bevel: 14, frost: 3, tint: 0.2 }} className="flex size-13 items-center justify-center">
            <Icon className="size-5 text-foreground" aria-hidden="true" />
          </GlassSurface>
        ))}
      </div>
    </div>
  );
}

export function GlassMockups() {
  const [slug, setSlug] = useState<Choice>("startup");
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="flex flex-col gap-4">
        <SegmentedControl aria-label="Template in the laptop" size="sm" value={slug} onValueChange={setSlug} className="self-start">
          {choices.map((choice) => (
            <SegmentedControlItem key={choice.value} value={choice.value}>
              {choice.label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
        <LaptopMockup label={`The ${slug} template on a laptop`}>
          <TemplateScreen key={slug} slug={slug} />
        </LaptopMockup>
      </div>
      <PhoneMockup label="Glass lock screen on a phone">
        <LockScreen />
      </PhoneMockup>
    </div>
  );
}
