import { ScrollArea } from "@/registry/fenix-ui/ui/scroll-area";

const albums = ["Night drive", "Glass cities", "Slow tide", "Paper moon", "North light", "Soft static", "Late bloom", "Open road"];

export default function ScrollAreaHorizontal() {
  return (
    <ScrollArea className="w-full max-w-lg rounded-2xl border border-border bg-card">
      <div className="flex w-max gap-4 p-4">
        {albums.map((album, index) => (
          <figure key={album} className="flex w-32 flex-col gap-2">
            <span className="aspect-square rounded-xl" style={{ background: `linear-gradient(135deg, oklch(0.7 0.15 ${index * 45}), oklch(0.5 0.15 ${index * 45 + 60}))` }} />
            <figcaption className="text-footnote font-medium">{album}</figcaption>
          </figure>
        ))}
      </div>
    </ScrollArea>
  );
}
