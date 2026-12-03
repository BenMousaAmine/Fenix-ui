import { Avatar, AvatarFallback, AvatarGroup } from "@/registry/fenix-ui/ui/avatar";

const team = ["AP", "LB", "MC", "JR", "SK", "TO", "NV"];

export default function AvatarGroupDemo() {
  return (
    <div className="flex flex-col items-center gap-2">
      <AvatarGroup max={4}>
        {team.map((initials) => (
          <Avatar key={initials}>
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
      <span className="text-caption text-muted-foreground">7 people on this project</span>
    </div>
  );
}
