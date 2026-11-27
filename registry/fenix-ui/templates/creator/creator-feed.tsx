"use client";

import { SocialFeed } from "@/registry/fenix-ui/blocks/social-feed";
import { Stories } from "@/registry/fenix-ui/blocks/stories";

export default function CreatorFeed() {
  return (
    <div className="flex flex-col gap-4 px-0 py-4 sm:px-4">
      <Stories className="px-4 sm:px-0" />
      <SocialFeed className="max-w-none rounded-none border-x-0 sm:rounded-3xl sm:border-x" />
    </div>
  );
}
