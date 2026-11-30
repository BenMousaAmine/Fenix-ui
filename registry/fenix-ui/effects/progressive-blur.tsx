import { cn } from "@/lib/utils";

type ProgressiveBlurProps = {
  side?: "top" | "bottom" | "left" | "right";
  layers?: number;
  strength?: number;
  className?: string;
};

const directions = { top: "to top", bottom: "to bottom", left: "to left", right: "to right" } as const;

function ProgressiveBlur({ side = "bottom", layers = 6, strength = 1, className }: ProgressiveBlurProps) {
  const step = 100 / layers;
  return (
    <div aria-hidden="true" data-slot="progressive-blur" className={cn("pointer-events-none absolute", side === "top" && "inset-x-0 top-0 h-1/3", side === "bottom" && "inset-x-0 bottom-0 h-1/3", side === "left" && "inset-y-0 left-0 w-1/3", side === "right" && "inset-y-0 right-0 w-1/3", className)}>
      {Array.from({ length: layers }, (_, index) => {
        const start = index * step;
        const mask = `linear-gradient(${directions[side]}, transparent ${start}%, black ${start + step}%, black ${Math.min(100, start + step * 2)}%, transparent ${Math.min(100, start + step * 3)}%)`;
        const blur = `blur(${Math.pow(2, index) * 0.5 * strength}px)`;
        return <span key={index} className="absolute inset-0" style={{ maskImage: mask, WebkitMaskImage: mask, backdropFilter: blur, WebkitBackdropFilter: blur }} />;
      })}
    </div>
  );
}

export { ProgressiveBlur };
