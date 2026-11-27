"use client";

import { useRef, type ComponentProps, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type VideoPreviewCardProps = Omit<ComponentProps<"div">, "children"> & {
  src: string;
  poster?: string;
  children?: ReactNode;
};

function VideoPreviewCard({ className, src, poster, children, ...props }: VideoPreviewCardProps) {
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const play = () => {
    if (reduce) return;
    void video.current?.play().catch(() => undefined);
  };
  const stop = () => {
    const element = video.current;
    if (!element) return;
    element.pause();
    element.currentTime = 0;
  };
  return (
    <div
      data-slot="video-preview-card"
      onPointerEnter={play}
      onPointerLeave={stop}
      onFocus={play}
      onBlur={stop}
      className={cn("group/video relative isolate overflow-hidden rounded-2xl border border-border bg-muted", className)}
      {...props}
    >
      <video ref={video} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" className="absolute inset-0 -z-10 size-full object-cover" />
      {children}
    </div>
  );
}

export { VideoPreviewCard };
