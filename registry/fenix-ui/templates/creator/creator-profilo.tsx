"use client";

import { useState } from "react";
import { CommentsThread } from "@/registry/fenix-ui/blocks/comments-thread";
import { FeedPost } from "@/registry/fenix-ui/blocks/feed-post";
import { MediaGallery } from "@/registry/fenix-ui/blocks/media-gallery";
import { ProfileHeader } from "@/registry/fenix-ui/blocks/profile-header";
import { posts } from "@/registry/fenix-ui/blocks/social-demo-data";

export default function CreatorProfilo() {
  const [tab, setTab] = useState("post");
  const mine = posts.filter((post) => post.authorId === "u1");
  const liked = posts.filter((post) => post.liked || post.saved);
  return (
    <div className="flex flex-col gap-4 py-4 sm:px-4">
      <ProfileHeader tab={tab} onTabChange={setTab} defaultFollowing className="rounded-none border-x-0 sm:rounded-3xl sm:border-x" />
      {tab === "post" && (
        <div className="divide-y divide-border border-y border-border bg-card sm:rounded-3xl sm:border">
          {[...mine, ...mine.map((post) => ({ ...post, id: `${post.id}-old`, time: "3 g" }))].map((post) => (
            <FeedPost key={post.id} post={post} />
          ))}
        </div>
      )}
      {tab === "risposte" && <CommentsThread className="rounded-none border-x-0 sm:rounded-3xl sm:border-x" />}
      {tab === "media" && <MediaGallery className="px-4 sm:px-0" />}
      {tab === "mi piace" && (
        <div className="divide-y divide-border border-y border-border bg-card sm:rounded-3xl sm:border">
          {liked.map((post) => (
            <FeedPost key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
