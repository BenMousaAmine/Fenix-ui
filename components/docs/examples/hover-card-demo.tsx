import { Avatar, AvatarFallback } from "@/registry/fenix-ui/ui/avatar";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/registry/fenix-ui/ui/hover-card";

export default function HoverCardDemo() {
  return (
    <p className="text-body-sm text-muted-foreground">
      Built by{" "}
      <HoverCard>
        <HoverCardTrigger href="#" className="font-medium text-primary underline-offset-4 hover:underline">
          @fenix
        </HoverCardTrigger>
        <HoverCardContent>
          <div className="flex gap-3">
            <Avatar size="lg">
              <AvatarFallback>FX</AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1">
              <p className="font-medium text-foreground">Fenix UI</p>
              <p className="text-muted-foreground">Components and blocks on Base UI, with Liquid Glass.</p>
              <p className="text-caption text-muted-foreground">Joined March 2026</p>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>{" "}
      and the community.
    </p>
  );
}
