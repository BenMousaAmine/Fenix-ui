import { cn } from "@/lib/utils";

type LineShadowTextProps = {
  text: string;
  color?: string;
  className?: string;
};

function LineShadowText({ text, color = "var(--primary)", className }: LineShadowTextProps) {
  return (
    <span data-slot="line-shadow-text" className={cn("relative inline-block", className)}>
      <span className="relative z-10">{text}</span>
      <span
        aria-hidden="true"
        data-fenix-motion
        className="absolute left-[0.05em] top-[0.05em] -z-0 bg-clip-text text-transparent [-webkit-background-clip:text] [animation:fenix-line-shadow_14s_linear_infinite]"
        style={{ backgroundImage: `repeating-linear-gradient(45deg, ${color} 0 2px, transparent 2px 5px)`, backgroundSize: "200% 200%" }}
      >
        {text}
      </span>
    </span>
  );
}

export { LineShadowText };
