import { Kbd, KbdGroup } from "@/registry/fenix-ui/ui/kbd";

export default function KbdGlass() {
  return (
    <p className="flex items-center gap-2 text-body-sm font-medium">
      Open Spotlight with
      <KbdGroup>
        <Kbd material="glass">⌘</Kbd>
        <Kbd material="glass">Space</Kbd>
      </KbdGroup>
    </p>
  );
}
