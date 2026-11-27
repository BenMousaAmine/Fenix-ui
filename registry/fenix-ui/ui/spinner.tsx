import type { ComponentProps } from "react";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type SpinnerProps = ComponentProps<"svg"> & {
  label?: string;
};

function Spinner({ className, label = "Caricamento", ...props }: SpinnerProps) {
  return (
    <LoaderCircle
      role="status"
      aria-label={label}
      data-slot="spinner"
      className={cn("size-4 animate-spin motion-reduce:animate-[spin_1.6s_linear_infinite]", className)}
      {...props}
    />
  );
}

export { Spinner };
