import { Bell, Pin, Star } from "lucide-react";
import { Toggle } from "@/registry/fenix-ui/ui/toggle";

export default function ToggleOutline() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Toggle variant="outline" size="sm">
        <Star />
        Starred
      </Toggle>
      <Toggle variant="outline" defaultPressed>
        <Bell />
        Notify me
      </Toggle>
      <Toggle variant="outline" size="lg">
        <Pin />
        Pinned
      </Toggle>
    </div>
  );
}
