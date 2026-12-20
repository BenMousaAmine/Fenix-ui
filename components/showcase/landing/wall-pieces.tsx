"use client";

import { useState } from "react";
import { Calendar as CalendarIcon, Camera, Mail, Music2, Settings } from "lucide-react";
import { PaymentCard } from "@/registry/fenix-ui/blocks/card-controls";
import { findProduct } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { GlassControlCenter } from "@/registry/fenix-ui/blocks/glass-control-center";
import { GlassDock, type GlassDockItem } from "@/registry/fenix-ui/blocks/glass-dock";
import { GlassNowPlaying } from "@/registry/fenix-ui/blocks/glass-now-playing";
import { GlassPhotoCard } from "@/registry/fenix-ui/blocks/glass-photo-card";
import { GlassWeatherWidget } from "@/registry/fenix-ui/blocks/glass-widgets";
import { PodcastPlayer } from "@/registry/fenix-ui/blocks/podcast-player";
import { ProductCard } from "@/registry/fenix-ui/blocks/product-card";
import { PromptInput } from "@/registry/fenix-ui/blocks/prompt-input";
import { RouteLoader } from "@/registry/fenix-ui/loaders/route-loader";
import { Calendar } from "@/registry/fenix-ui/ui/calendar";
import { siteToast } from "@/components/showcase/site-toast";
import { Tile } from "@/components/showcase/landing/tile";

const startDate = new Date(2026, 11, 18);

const dockItems: ReadonlyArray<Pick<GlassDockItem, "id" | "label" | "icon" | "active">> = [
  { id: "mail", label: "Mail", icon: <Mail />, active: true },
  { id: "calendar", label: "Calendar", icon: <CalendarIcon /> },
  { id: "music", label: "Music", icon: <Music2 />, active: true },
  { id: "camera", label: "Camera", icon: <Camera /> },
  { id: "settings", label: "Settings", icon: <Settings /> },
];

function CalendarTile() {
  const [date, setDate] = useState<Date | undefined>(startDate);
  return (
    <Tile className="flex justify-center p-2">
      <Calendar mode="single" selected={date} onSelect={setDate} defaultMonth={startDate} />
    </Tile>
  );
}

function ProductTile() {
  const product = findProduct("p1");
  if (!product) return null;
  return (
    <Tile>
      <ProductCard product={product} href="/components" onAdd={(added) => siteToast.success(`${added.name} added to the bag`)} />
    </Tile>
  );
}

function PromptTile() {
  return <PromptInput placeholder="Ask for a page" onSubmit={(text) => siteToast.success("This is a sample field", { description: `You wrote: ${text}` })} />;
}

function RouteTile() {
  return (
    <Tile className="flex justify-center py-6">
      <RouteLoader label="Planning your stops" />
    </Tile>
  );
}

function DockTile() {
  return <GlassDock items={dockItems.map((item) => ({ ...item, tile: "from-primary to-fenix-blue-10 bg-linear-to-b text-primary-foreground", onSelect: () => siteToast.show(`${item.label} opened`) }))} />;
}

export function WallPieces({ hue }: { hue: number }) {
  return (
    <div className="flex items-start gap-4 [&>div]:flex [&>div]:w-[18rem] [&>div]:shrink-0 [&>div]:flex-col [&>div]:gap-4">
      <div className="lg:pt-10">
        <GlassPhotoCard title="Morning ridge" location="Dolomites" author="Emma Carter" likes={12} />
        <GlassNowPlaying />
        <RouteTile />
      </div>
      <div className="!w-[19.25rem] lg:-mt-16">
        <PaymentCard holder="Emma Carter" number="4242 4242 4242 4242" expiry="08/28" cvc="123" hue={hue} frozen={false} revealed={false} />
        <CalendarTile />
        <PromptTile />
        <GlassWeatherWidget className="max-w-none" />
      </div>
      <div className="lg:pt-4">
        <GlassControlCenter />
        <ProductTile />
        <DockTile />
      </div>
      <div className="!w-[22rem] max-[1699px]:!hidden">
        <PodcastPlayer />
      </div>
    </div>
  );
}
