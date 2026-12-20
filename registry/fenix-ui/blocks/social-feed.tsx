"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { FeedPost, type FeedPostProps } from "@/registry/fenix-ui/blocks/feed-post";
import { PostComposer } from "@/registry/fenix-ui/blocks/post-composer";
import { SocialAvatar } from "@/registry/fenix-ui/blocks/social-avatar";
import { findUser, posts as demo, type Post } from "@/registry/fenix-ui/blocks/social-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Skeleton } from "@/registry/fenix-ui/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/registry/fenix-ui/ui/tabs";

const incoming: ReadonlyArray<Post> = [
  { id: "n1", authorId: "u5", time: "now", text: "Does anyone know if the trail up Bear Mountain is icy yet?", likes: 3, comments: 1, reposts: 0, views: 120 },
  { id: "n2", authorId: "u7", time: "now", text: "We're playing at the Social Club tonight, doors at 9 PM. See you there! #music", likes: 18, comments: 4, reposts: 2, views: 640 },
];

function PostSkeleton() {
  return (
    <div className="flex gap-3 px-4 py-4" aria-hidden="true">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    </div>
  );
}

function SocialFeed({ posts = demo, onPostAction, className }: { posts?: ReadonlyArray<Post>; onPostAction?: FeedPostProps["onAction"]; className?: string }) {
  const [tab, setTab] = useState("for-you");
  const [list, setList] = useState<Array<Post>>(() => [...posts]);
  const [waiting, setWaiting] = useState<Array<Post>>([]);
  const [loading, setLoading] = useState(false);
  const [pages, setPages] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const sentinel = useRef<HTMLDivElement>(null);
  const visible = tab === "for-you" ? list : list.filter((post) => ["u1", "u3", "u4"].includes(post.authorId));

  useEffect(() => {
    const timer = window.setTimeout(() => setWaiting([...incoming]), 6000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const node = sentinel.current;
    if (!node || pages >= 2) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting && !loading) {
        setLoading(true);
        window.setTimeout(() => {
          setList((current) => [...current, ...posts.slice(0, 3).map((post) => ({ ...post, id: `${post.id}-p${pages + 1}`, time: `${pages + 2} d` }))]);
          setPages((value) => value + 1);
          setLoading(false);
        }, 900);
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [loading, pages, posts]);

  const showNew = () => {
    setList((current) => [...waiting, ...current]);
    setWaiting([]);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section data-slot="social-feed" aria-label="Feed" className={cn("relative mx-auto w-full max-w-xl rounded-3xl border border-border bg-card", className)}>
      <div ref={top} className="scroll-mt-32" />
      <div data-material="frosted-regular" className="sticky top-14 z-10 rounded-t-3xl border-x-0 border-t-0 shadow-none">
        <Tabs value={tab} onValueChange={(value) => setTab(String(value))}>
          <TabsList variant="line" className="w-full">
            <TabsTrigger value="for-you" className="flex-1">
              For you
            </TabsTrigger>
            <TabsTrigger value="following" className="flex-1">
              Following
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <AnimatePresence>
          {waiting.length > 0 && (
            <motion.button type="button" onClick={showNew} initial={{ opacity: 0, y: -10, x: "-50%" }} animate={{ opacity: 1, y: 0, x: "-50%" }} exit={{ opacity: 0, y: -10, x: "-50%" }} transition={spring.release} className="absolute left-1/2 top-full mt-3 flex items-center gap-2 rounded-full bg-primary py-1.5 pl-2 pr-3.5 text-footnote font-medium text-primary-foreground shadow-lg">
              <span className="flex -space-x-2">
                {waiting.map((post) => (
                  <SocialAvatar key={post.id} user={findUser(post.authorId)} size="xs" className="ring-2 ring-primary" />
                ))}
              </span>
              <ArrowUp className="size-3.5" aria-hidden="true" />
              {waiting.length} new {waiting.length === 1 ? "post" : "posts"}
            </motion.button>
          )}
        </AnimatePresence>
      </div>
      <PostComposer className="border-b border-border" onPublish={({ text, media }) => setList((current) => [{ id: `mine-${current.length}`, authorId: "u1", time: "now", text, media, likes: 0, comments: 0, reposts: 0, views: 0 }, ...current])} />
      <ul className="divide-y divide-border">
        <AnimatePresence initial={false}>
          {visible.map((post) => (
            <motion.li key={post.id} layout="position" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={spring.smooth} className="overflow-hidden">
              <FeedPost post={post} onAction={onPostAction} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {loading && (
        <div className="divide-y divide-border border-t border-border">
          <PostSkeleton />
          <PostSkeleton />
        </div>
      )}
      <div ref={sentinel} className="h-px" />
      {pages >= 2 && <p className="border-t border-border py-6 text-center text-footnote text-muted-foreground">You&apos;re all caught up. Check back later for more posts.</p>}
    </section>
  );
}

export { SocialFeed };
