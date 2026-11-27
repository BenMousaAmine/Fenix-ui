import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

type GooeyProps = ComponentProps<"div"> & {
  strength?: number;
};

function Gooey({ className, strength = 10, children, style, ...props }: GooeyProps) {
  const id = useId().replace(/:/g, "");
  return (
    <div data-slot="gooey" className={cn("relative", className)} {...props}>
      <svg aria-hidden="true" className="absolute size-0">
        <filter id={`goo-${id}`}>
          <feGaussianBlur in="SourceGraphic" stdDeviation={strength} result="blur" />
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo" />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </svg>
      <div style={{ filter: `url(#goo-${id})`, ...style }}>{children}</div>
    </div>
  );
}

export { Gooey };
