"use client";

import { useState } from "react";
import { Calendar as CalendarIcon, Camera, Mail, Music2, Settings } from "lucide-react";
import { PaymentCard } from "@/components/blocks/card-controls";
import { findProduct } from "@/components/blocks/commerce-demo-data";
import { GlassControlCenter } from "@/components/blocks/glass-control-center";
import { GlassDock, type GlassDockItem } from "@/components/blocks/glass-dock";
import { GlassNowPlaying } from "@/components/blocks/glass-now-playing";
import { GlassPhotoCard } from "@/components/blocks/glass-photo-card";
import { GlassWeatherWidget } from "@/components/blocks/glass-widgets";
import { PodcastPlayer } from "@/components/blocks/podcast-player";
import { ProductCard } from "@/components/blocks/product-card";
import { PromptInput } from "@/components/blocks/prompt-input";
import { RouteLoader } from "@/components/loaders/route-loader";
import { Calendar } from "@/components/ui/calendar";
import { toast } from "@/components/ui/toast";
import { Tile } from "@/components/wall/tile";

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
      <ProductCard product={product} href="#components" onAdd={(added) => toast.success(`${added.name} added to the bag`)} />
    </Tile>
  );
}

function PromptTile() {
  return <PromptInput placeholder="Ask for a page" onSubmit={(text) => toast.success("This is a sample field", { description: `You wrote: ${text}` })} />;
}

function RouteTile() {
  return (
    <Tile className="flex justify-center py-6">
      <RouteLoader label="Planning your stops" />
    </Tile>
  );
}

function DockTile() {
  return <GlassDock items={dockItems.map((item) => ({ ...item, tile: "from-primary to-fenix-blue-10 bg-linear-to-b text-primary-foreground", onSelect: () => toast(`${item.label} opened`) }))} />;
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
