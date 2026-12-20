"use client";

import { useState, type ReactNode } from "react";
import { demoAction } from "@/components/showcase/demo-action";
import { CommentsThread } from "@/registry/fenix-ui/blocks/comments-thread";
import { CreatorStats } from "@/registry/fenix-ui/blocks/creator-stats";
import { FeedPost } from "@/registry/fenix-ui/blocks/feed-post";
import { MediaGallery } from "@/registry/fenix-ui/blocks/media-gallery";
import { PodcastPlayer } from "@/registry/fenix-ui/blocks/podcast-player";
import { PostComposer } from "@/registry/fenix-ui/blocks/post-composer";
import { ProfileHeader } from "@/registry/fenix-ui/blocks/profile-header";
import { SocialFeed } from "@/registry/fenix-ui/blocks/social-feed";
import { posts } from "@/registry/fenix-ui/blocks/social-demo-data";
import { Stories } from "@/registry/fenix-ui/blocks/stories";
import { VideoPlayer } from "@/registry/fenix-ui/blocks/video-player";
import { toast } from "@/registry/fenix-ui/ui/toast";
import { BlockFrame } from "@/components/showcase/blocks-frame";

function Pad({ children, width = "max-w-content" }: { children: ReactNode; width?: string }) {
  return <div className={`mx-auto ${width} px-[var(--fenix-gutter)] py-10`}>{children}</div>;
}

function Resettable({ name, title, render }: { name: string; title: string; render: (key: number) => ReactNode }) {
  const [key, setKey] = useState(0);
  return (
    <BlockFrame name={name} title={title} onReset={() => setKey((value) => value + 1)}>
      {render(key)}
    </BlockFrame>
  );
}

export function SectorSocial() {
  return (
    <div>
      <Resettable name="stories" title="Stories" render={(key) => <Pad width="max-w-2xl"><Stories key={key} onCreate={demoAction("Add to your story")} /></Pad>} />
      <Resettable name="social-feed" title="Feed" render={(key) => <Pad width="max-w-2xl"><SocialFeed key={key} onPostAction={demoAction("Post action")} /></Pad>} />
      <BlockFrame name="feed-post" title="Post">
        <Pad width="max-w-xl">
          <div className="divide-y divide-border rounded-3xl border border-border bg-card">
            {posts.slice(2, 4).map((post) => (
              <FeedPost key={post.id} post={post} onAction={demoAction("Post action")} />
            ))}
          </div>
        </Pad>
      </BlockFrame>
      <Resettable name="post-composer" title="New post" render={(key) => <Pad width="max-w-xl"><div className="rounded-3xl border border-border bg-card"><PostComposer key={key} onPublish={({ text, media }) => toast.success(`Published: ${text.slice(0, 40) || `${media.length} ${media.length === 1 ? "photo" : "photos"}`}`)} /></div></Pad>} />
      <Resettable name="profile-header" title="Profile" render={(key) => <Pad width="max-w-2xl"><ProfileHeader key={key} onMessage={demoAction("Send a message")} onMore={demoAction("More actions")} /></Pad>} />
      <Resettable name="comments-thread" title="Comments" render={(key) => <Pad width="max-w-2xl"><CommentsThread key={key} /></Pad>} />
      <BlockFrame name="media-gallery" title="Gallery">
        <Pad width="max-w-3xl">
          <MediaGallery />
        </Pad>
      </BlockFrame>
      <Resettable name="podcast-player" title="Podcast player" render={(key) => <Pad width="max-w-xl"><PodcastPlayer key={key} /></Pad>} />
      <Resettable name="video-player" title="Video player" render={(key) => <Pad width="max-w-4xl"><VideoPlayer key={key} /></Pad>} />
      <BlockFrame name="creator-stats" title="Creator analytics">
        <Pad>
          <CreatorStats />
        </Pad>
      </BlockFrame>
    </div>
  );
}
