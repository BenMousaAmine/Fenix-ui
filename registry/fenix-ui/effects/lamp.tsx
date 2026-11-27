import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type LampProps = ComponentProps<"div"> & {
  color?: string;
};

function Lamp({ className, color = "var(--fenix-blue-9)", children, ...props }: LampProps) {
  return (
    <div data-slot="lamp" className={cn("relative isolate flex flex-col items-center overflow-hidden bg-fenix-gray-1", className)} {...props}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex h-80 justify-center">
        <div className="absolute right-1/2 h-56 w-[28rem]" style={{ background: `conic-gradient(from 70deg at center top, ${color}, transparent 30%)` }} />
        <div className="absolute left-1/2 h-56 w-[28rem]" style={{ background: `conic-gradient(from 290deg at center top, transparent 70%, ${color})` }} />
        <div className="absolute top-40 h-40 w-full bg-fenix-gray-1 blur-2xl" />
        <div className="absolute top-0 h-36 w-[28rem] rounded-full opacity-50 blur-3xl" style={{ background: color }} />
        <div className="absolute top-0 h-0.5 w-[28rem]" style={{ background: color, boxShadow: `0 0 24px 4px ${color}` }} />
      </div>
      <div className="relative z-10 flex w-full flex-col items-center pt-40">{children}</div>
    </div>
  );
}

export { Lamp };
