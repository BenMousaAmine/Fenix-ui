"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bell, CalendarDays, Link2, Mail, MapPin, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { MediaPlaceholder } from "@/registry/fenix-ui/blocks/media-placeholder";
import { SocialAvatar, UserName } from "@/registry/fenix-ui/blocks/social-avatar";
import { compact, users, type SocialUser } from "@/registry/fenix-ui/blocks/social-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/registry/fenix-ui/ui/tabs";
import { toast } from "@/registry/fenix-ui/ui/toast";

type ProfileHeaderProps = {
  user?: SocialUser;
  stats?: { posts: number; followers: number; following: number };
  defaultFollowing?: boolean;
  tab?: string;
  onTabChange?: (tab: string) => void;
  onMessage?: () => void;
  onMore?: () => void;
  className?: string;
};

function ProfileHeader({ user = users[0] as SocialUser, stats = { posts: 412, followers: 28400, following: 318 }, defaultFollowing = false, tab: controlledTab, onTabChange, onMessage, onMore, className }: ProfileHeaderProps) {
  const [following, setFollowing] = useState(defaultFollowing);
  const [hover, setHover] = useState(false);
  const [notify, setNotify] = useState(false);
  const [internalTab, setInternalTab] = useState("posts");
  const tab = controlledTab ?? internalTab;
  const followers = stats.followers + (following && !defaultFollowing ? 1 : 0) - (!following && defaultFollowing ? 1 : 0);

  const follow = () => {
    setFollowing((value) => !value);
    setHover(false);
    if (following) setNotify(false);
  };

  return (
    <section data-slot="profile-header" aria-label={`${user.name}'s profile`} className={cn("overflow-hidden rounded-3xl border border-border bg-card", className)}>
      <div className="relative aspect-[3/1] w-full overflow-hidden">
        <MediaPlaceholder seed={user.hue * 7 + 3} label="Cover image" />
      </div>
      <div className="flex flex-col gap-4 px-5 pb-0">
        <div className="flex items-end justify-between gap-3">
          <SocialAvatar user={user} size="xl" className="-mt-12 ring-4 ring-card" />
          <div className="flex items-center gap-2 pt-3">
            {onMore && (
              <Button variant="outline" size="icon-sm" aria-label="More actions" onClick={onMore} className="rounded-full">
                <MoreHorizontal />
              </Button>
            )}
            {onMessage && (
              <Button variant="outline" size="icon-sm" aria-label={`Message ${user.name}`} onClick={onMessage} className="rounded-full">
                <Mail />
              </Button>
            )}
            <AnimatePresence initial={false}>
              {following && (
                <motion.span initial={{ opacity: 0, scale: 0.6, width: 0 }} animate={{ opacity: 1, scale: 1, width: "auto" }} exit={{ opacity: 0, scale: 0.6, width: 0 }} transition={spring.snappy}>
                  <Button variant={notify ? "primary" : "outline"} size="icon-sm" aria-pressed={notify} aria-label={notify ? "Turn off notifications" : "Turn on notifications"} className="rounded-full" onClick={() => { setNotify((value) => !value); toast(notify ? "Notifications turned off" : `You'll be notified about every post from ${user.name}`); }}>
                    <Bell />
                  </Button>
                </motion.span>
              )}
            </AnimatePresence>
            <Button
              size="sm"
              variant={following ? (hover ? "destructive-soft" : "outline") : "primary"}
              aria-pressed={following}
              onClick={follow}
              onPointerEnter={() => setHover(true)}
              onPointerLeave={() => setHover(false)}
              className="min-w-32 rounded-full"
            >
              {following ? (hover ? "Unfollow" : "Following") : "Follow"}
            </Button>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <h2 className="text-title">
            <UserName user={user} />
          </h2>
          <p className="text-body-sm text-muted-foreground">@{user.handle}</p>
        </div>
        {user.bio && <p className="max-w-prose text-body">{user.bio}</p>}
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-footnote text-muted-foreground">
          <li className="flex items-center gap-1">
            <MapPin className="size-4" aria-hidden="true" />
            New York
          </li>
          <li className="flex items-center gap-1">
            <Link2 className="size-4" aria-hidden="true" />
            <a href="#" className="text-primary hover:underline">
              emmacarter.example
            </a>
          </li>
          <li className="flex items-center gap-1">
            <CalendarDays className="size-4" aria-hidden="true" />
            On Fenix since March 2021
          </li>
        </ul>
        <ul className="flex gap-5 text-body-sm">
          {[
            { label: "posts", value: stats.posts },
            { label: "followers", value: followers },
            { label: "following", value: stats.following },
          ].map((stat) => (
            <li key={stat.label}>
              <a href="#" className="hover:underline">
                <strong className="font-semibold tabular-nums">{compact(stat.value)}</strong> <span className="text-muted-foreground">{stat.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <Tabs value={tab} onValueChange={(value) => { setInternalTab(String(value)); onTabChange?.(String(value)); }}>
          <TabsList variant="line" className="-mx-5 w-[calc(100%+2.5rem)] overflow-x-auto px-3 [scrollbar-width:none]">
            {["posts", "replies", "media", "likes"].map((item) => (
              <TabsTrigger key={item} value={item} className="flex-1 capitalize">
                {item}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </section>
  );
}

export { ProfileHeader };
