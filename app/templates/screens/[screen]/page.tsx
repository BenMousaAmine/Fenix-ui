import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PreviewBar } from "@/components/showcase/preview-bar";
import { ScreenView } from "@/components/showcase/screens";
import { screens, type ScreenSlug } from "@/components/showcase/screens-meta";

type Params = { params: Promise<{ screen: string }> };

export function generateStaticParams() {
  return screens.map((screen) => ({ screen: screen.slug }));
}

function find(slug: string) {
  return screens.find((screen) => screen.slug === slug);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { screen } = await params;
  const meta = find(screen);
  return { title: `${meta?.title ?? "Screen"} · Fenix UI`, description: meta?.description };
}

export default async function ScreenPage({ params }: Params) {
  const { screen } = await params;
  const meta = find(screen);
  if (!meta) notFound();
  return (
    <>
      <ScreenView slug={meta.slug as ScreenSlug} />
      <PreviewBar />
    </>
  );
}
