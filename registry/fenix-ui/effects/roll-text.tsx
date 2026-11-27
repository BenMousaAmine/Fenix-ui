import { cn } from "@/lib/utils";

type RollTextProps = {
  text: string;
  className?: string;
  stagger?: number;
};

function RollText({ text, className, stagger = 18 }: RollTextProps) {
  return (
    <span data-slot="roll-text" aria-label={text} className={cn("group/roll inline-flex overflow-hidden leading-[1.15]", className)}>
      {Array.from(text).map((char, index) => (
        <span key={index} aria-hidden="true" className="relative inline-flex flex-col">
          <span
            className="whitespace-pre transition-transform duration-[var(--fenix-duration-snappy)] ease-spring group-hover/roll:-translate-y-full group-focus-visible/roll:-translate-y-full motion-reduce:transition-none"
            style={{ transitionDelay: `${index * stagger}ms` }}
          >
            {char}
          </span>
          <span
            className="absolute left-0 top-full whitespace-pre transition-transform duration-[var(--fenix-duration-snappy)] ease-spring group-hover/roll:-translate-y-full group-focus-visible/roll:-translate-y-full motion-reduce:transition-none"
            style={{ transitionDelay: `${index * stagger}ms` }}
          >
            {char}
          </span>
        </span>
      ))}
    </span>
  );
}

export { RollText };
