import type { CSSProperties } from "react";
import { BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SocialUser } from "@/registry/fenix-ui/blocks/social-demo-data";

const sizes = { xs: "size-6 text-[9px]", sm: "size-8 text-caption", md: "size-10 text-footnote", lg: "size-14 text-body-sm", xl: "size-24 text-title" } as const;

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function SocialAvatar({ user, size = "md", ring, className }: { user: SocialUser; size?: keyof typeof sizes; ring?: "unseen" | "seen"; className?: string }) {
  const avatar = (
    <span aria-hidden="true" className={cn("flex shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,oklch(0.75_0.12_var(--hue)),oklch(0.5_0.16_calc(var(--hue)_+_40)))] font-semibold text-white", sizes[size], ring && "ring-2 ring-background", !ring && className)} style={{ "--hue": user.hue } as CSSProperties}>
      {initials(user.name)}
    </span>
  );
  if (!ring) return avatar;
  return <span className={cn("rounded-full p-[3px]", ring === "unseen" ? "bg-[conic-gradient(from_200deg,oklch(0.7_0.2_40),oklch(0.62_0.24_350),oklch(0.6_0.22_300),oklch(0.7_0.2_40))]" : "bg-fenix-gray-6", className)}>{avatar}</span>;
}

function UserName({ user, className }: { user: SocialUser; className?: string }) {
  return (
    <span className={cn("inline-flex min-w-0 items-center gap-1 font-semibold", className)}>
      <span className="truncate">{user.name}</span>
      {user.verified && <BadgeCheck className="size-4 shrink-0 fill-primary text-primary-foreground" aria-label="Account verificato" />}
    </span>
  );
}

export { SocialAvatar, UserName };
