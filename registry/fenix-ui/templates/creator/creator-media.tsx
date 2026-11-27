"use client";

import { PodcastPlayer } from "@/registry/fenix-ui/blocks/podcast-player";
import { VideoPlayer } from "@/registry/fenix-ui/blocks/video-player";

export default function CreatorMedia() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-6 md:px-8">
      <section className="flex flex-col gap-3">
        <h1 className="text-title-lg">Video</h1>
        <VideoPlayer />
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="text-title">Podcast</h2>
        <PodcastPlayer />
      </section>
    </div>
  );
}
