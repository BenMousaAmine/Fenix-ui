import { cn } from "@/lib/utils";

type GlitchTextProps = {
  text: string;
  className?: string;
  hoverOnly?: boolean;
};

function GlitchText({ text, className, hoverOnly = false }: GlitchTextProps) {
  const layer = "pointer-events-none absolute inset-0 select-none [animation-duration:0.9s] [animation-iteration-count:infinite] [animation-timing-function:steps(2,end)]";
  return (
    <span data-slot="glitch-text" data-fenix-motion className={cn("group/glitch relative inline-block", className)}>
      <span className="relative">{text}</span>
      <span
        aria-hidden="true"
        className={cn(layer, "[animation-name:fenix-glitch-a] text-[oklch(0.7_0.25_25)] mix-blend-screen dark:mix-blend-screen", hoverOnly && "[animation-play-state:paused] opacity-0 group-hover/glitch:opacity-100 group-hover/glitch:[animation-play-state:running]")}
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className={cn(layer, "[animation-name:fenix-glitch-b] text-[oklch(0.75_0.18_200)] mix-blend-screen", hoverOnly && "[animation-play-state:paused] opacity-0 group-hover/glitch:opacity-100 group-hover/glitch:[animation-play-state:running]")}
      >
        {text}
      </span>
    </span>
  );
}

export { GlitchText };
