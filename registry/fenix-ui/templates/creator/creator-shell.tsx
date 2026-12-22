"use client";

import { useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { BarChart3, Compass, Home, PenSquare, PlayCircle, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { PostComposer } from "@/registry/fenix-ui/blocks/post-composer";
import { SocialAvatar, UserName } from "@/registry/fenix-ui/blocks/social-avatar";
import { users } from "@/registry/fenix-ui/blocks/social-demo-data";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/registry/fenix-ui/ui/dialog";
import { Toaster, toast } from "@/registry/fenix-ui/ui/toast";
import { TemplateBase, TemplateLink, useTemplatePath } from "@/registry/fenix-ui/templates/template-link";

const nav: ReadonlyArray<{ label: string; href: string; icon: LucideIcon }> = [
  { label: "Home", href: "/", icon: Home },
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Media", href: "/media", icon: PlayCircle },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Profile", href: "/profile", icon: User },
];

const trends = [
  { tag: "#mountains", posts: "12.4K posts" },
  { tag: "#lakeplacid", posts: "3.1K posts" },
  { tag: "#designsystem", posts: "1.8K posts" },
  { tag: "#gardening", posts: "940 posts" },
];

function Suggestions() {
  const [following, setFollowing] = useState<ReadonlySet<string>>(new Set());
  return (
    <aside aria-label="Suggestions" className="sticky top-0 hidden h-dvh flex-col gap-4 overflow-y-auto p-4 xl:flex">
      <section className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-4">
        <h2 className="text-body font-semibold">Trending</h2>
        <ol className="flex flex-col gap-3">
          {trends.map((trend, index) => (
            <li key={trend.tag}>
              <TemplateLink href="/explore" className="flex flex-col hover:underline">
                <span className="text-caption text-muted-foreground">{index + 1} · In the United States</span>
                <span className="text-body-sm font-semibold">{trend.tag}</span>
                <span className="text-caption text-muted-foreground">{trend.posts}</span>
              </TemplateLink>
            </li>
          ))}
        </ol>
      </section>
      <section className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-4">
        <h2 className="text-body font-semibold">Who to follow</h2>
        <ul className="flex flex-col gap-3">
          {users.slice(2, 6).map((user) => {
            const active = following.has(user.id);
            return (
              <li key={user.id} className="flex items-center gap-3">
                <SocialAvatar user={user} size="sm" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <UserName user={user} className="text-body-sm" />
                  <span className="truncate text-caption text-muted-foreground">@{user.handle}</span>
                </span>
                <Button size="xs" variant={active ? "outline" : "primary"} aria-pressed={active} className="rounded-full" onClick={() => setFollowing((current) => { const next = new Set(current); if (next.has(user.id)) next.delete(user.id); else next.add(user.id); return next; })}>
                  {active ? "Following" : "Follow"}
                </Button>
              </li>
            );
          })}
        </ul>
      </section>
    </aside>
  );
}

function Frame({ children }: { children: ReactNode }) {
  const path = useTemplatePath();
  const [composer, setComposer] = useState(false);
  const me = users[0];
  const wide = path === "/media" || path === "/analytics";
  return (
    <div className={cn("mx-auto min-h-dvh max-w-7xl md:grid", wide ? "md:grid-cols-[16rem_1fr]" : "md:grid-cols-[16rem_1fr] xl:grid-cols-[16rem_1fr_20rem]")}>
      <aside className="sticky top-0 hidden h-dvh flex-col gap-2 border-r border-border p-4 md:flex">
        <TemplateLink href="/" className="mb-4 px-3 text-title-sm font-bold tracking-tight">
          Fenix<span className="text-primary">.</span>
        </TemplateLink>
        <nav aria-label="Sections" className="flex flex-col gap-1">
          {nav.map((item) => (
            <TemplateLink key={item.href} href={item.href} aria-current={item.href === path ? "page" : undefined} className="flex items-center gap-3 rounded-full px-3 py-2.5 text-body text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-[current=page]:font-semibold aria-[current=page]:text-foreground">
              <item.icon className="size-5" aria-hidden="true" />
              {item.label}
            </TemplateLink>
          ))}
        </nav>
        <Button size="lg" className="mt-3 rounded-full" onClick={() => setComposer(true)}>
          <PenSquare />
          Post
        </Button>
        {me && (
          <TemplateLink href="/profile" className="mt-auto flex items-center gap-3 rounded-full p-2 hover:bg-accent">
            <SocialAvatar user={me} size="sm" />
            <span className="flex min-w-0 flex-col">
              <UserName user={me} className="text-body-sm" />
              <span className="truncate text-caption text-muted-foreground">@{me.handle}</span>
            </span>
          </TemplateLink>
        )}
      </aside>
      <main id="content" className="min-w-0 border-border pb-[calc(4.5rem+max(0.5rem,env(safe-area-inset-bottom)))] md:pb-0 xl:border-r">
        {children}
      </main>
      {!wide && <Suggestions />}
      <button type="button" aria-label="Post" onClick={() => setComposer(true)} className="fixed bottom-[calc(4.5rem+max(0.5rem,env(safe-area-inset-bottom)))] right-4 z-[var(--fenix-z-sticky)] flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg md:hidden">
        <PenSquare className="size-6" />
      </button>
      <nav aria-label="Sections" data-material="frosted-thick" className="fixed inset-x-0 bottom-0 z-[var(--fenix-z-sticky)] grid grid-cols-5 rounded-none border-x-0 border-b-0 px-1 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 shadow-none md:hidden">
        {nav.map((item) => {
          const active = item.href === path;
          return (
            <TemplateLink key={item.href} href={item.href} aria-label={item.label} aria-current={active ? "page" : undefined} className={cn("flex h-11 items-center justify-center rounded-xl", active ? "text-foreground" : "text-muted-foreground")}>
              <item.icon className={cn("size-6", active && "stroke-[2.5]")} aria-hidden="true" />
            </TemplateLink>
          );
        })}
      </nav>
      <Dialog open={composer} onOpenChange={setComposer}>
        <DialogContent className="p-0 sm:max-w-lg">
          <DialogTitle className="sr-only">New post</DialogTitle>
          <DialogDescription className="sr-only">Write and publish a post</DialogDescription>
          <PostComposer
            onPublish={({ text }) => {
              setComposer(false);
              toast.success(text ? `Posted: ${text.slice(0, 40)}` : "Post published");
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

function CreatorShell({ base, children }: { base: string; children: ReactNode }) {
  return (
    <TemplateBase base={base}>
      <Frame>{children}</Frame>
      <Toaster position="top-center" />
    </TemplateBase>
  );
}

export { CreatorShell };
