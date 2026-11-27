import { cn } from "@/lib/utils";

type RippleProps = {
  className?: string;
  circles?: number;
  size?: number;
  color?: string;
};

function Ripple({ className, circles = 6, size = 180, color = "var(--primary)" }: RippleProps) {
  return (
    <div aria-hidden="true" data-slot="ripple" data-fenix-motion className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      {Array.from({ length: circles }, (_, index) => (
        <div
          key={index}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border [animation:fenix-ripple_3.6s_var(--fenix-ease-out)_infinite]"
          style={{
            width: size + index * 90,
            height: size + index * 90,
            borderColor: `color-mix(in oklch, ${color} ${55 - index * 7}%, transparent)`,
            background: `color-mix(in oklch, ${color} ${14 - index * 2}%, transparent)`,
            animationDelay: `${index * 0.35}s`,
          }}
        />
      ))}
    </div>
  );
}

export { Ripple };
