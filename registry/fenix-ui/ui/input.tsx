import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "@/lib/utils";

const inputClasses =
  "h-9 w-full min-w-0 rounded-lg border border-input bg-card px-3 text-body-sm text-foreground shadow-xs outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground file:mr-3 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-footnote file:font-medium file:text-foreground hover:border-fenix-gray-8 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-[var(--fenix-opacity-disabled)] aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-invalid:border-destructive data-invalid:ring-3 data-invalid:ring-destructive/20";

function Input({ className, type, ...props }: InputPrimitive.Props) {
  return <InputPrimitive data-slot="input" type={type} className={cn(inputClasses, className)} {...props} />;
}

export { Input, inputClasses };
