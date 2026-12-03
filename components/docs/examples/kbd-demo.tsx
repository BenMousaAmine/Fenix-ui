import { Kbd, KbdGroup } from "@/registry/fenix-ui/ui/kbd";

const shortcuts = [
  { label: "Search", keys: ["⌘", "K"] },
  { label: "Save", keys: ["⌘", "S"] },
  { label: "Command palette", keys: ["⇧", "⌘", "P"] },
];

export default function KbdDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3 text-body-sm">
      {shortcuts.map((shortcut) => (
        <div key={shortcut.label} className="flex items-center justify-between gap-6">
          <span>{shortcut.label}</span>
          <KbdGroup>
            {shortcut.keys.map((key) => (
              <Kbd key={key}>{key}</Kbd>
            ))}
          </KbdGroup>
        </div>
      ))}
      <p className="text-muted-foreground">
        Press <Kbd>Esc</Kbd> to close.
      </p>
    </div>
  );
}
