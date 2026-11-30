"use client";

import { ImageGenerator } from "@/registry/fenix-ui/blocks/image-generator";

export default function AssistantImages() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 md:px-8 md:py-10">
      <div>
        <h1 className="text-title-lg">Images</h1>
        <p className="text-body text-muted-foreground">Describe what you have in mind, then pick a style and format.</p>
      </div>
      <ImageGenerator />
    </div>
  );
}
