"use client";

import { Fragment, useId } from "react";
import { OTPField as OTPFieldPrimitive } from "@base-ui/react/otp-field";
import { cn } from "@/lib/utils";

type OtpInputProps = Omit<OTPFieldPrimitive.Root.Props, "length"> & {
  length?: number;
  groupSize?: number;
};

function OtpInput({ className, length = 6, groupSize = 3, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, ...props }: OtpInputProps) {
  const labelId = useId();
  const labelledBy = ariaLabelledBy ?? (ariaLabel ? labelId : undefined);
  return (
    <>
      {ariaLabel && !ariaLabelledBy && (
        <span id={labelId} className="sr-only">
          {ariaLabel}
        </span>
      )}
      <OTPFieldPrimitive.Root
        data-slot="otp-input"
        length={length}
        aria-labelledby={labelledBy}
        className={cn("flex items-center gap-2", className)}
        {...props}
      >
        {Array.from({ length }, (_, index) => (
          <Fragment key={index}>
            {index > 0 && groupSize > 0 && index % groupSize === 0 && (
              <OTPFieldPrimitive.Separator className="mx-1 h-0.5 w-3 rounded-full bg-fenix-gray-7" />
            )}
            <OTPFieldPrimitive.Input
              aria-label={index === 0 ? undefined : `Cifra ${index + 1} di ${length}`}
              aria-labelledby={index === 0 ? labelledBy : undefined}
              className="size-11 rounded-lg border border-input bg-card text-center font-mono text-title-sm tabular-nums text-foreground shadow-xs outline-none transition-[border-color,box-shadow,scale] duration-[var(--fenix-duration-micro)] ease-spring focus:scale-105 focus:border-ring focus:ring-3 focus:ring-ring/40 data-invalid:border-destructive motion-reduce:focus:scale-100"
            />
          </Fragment>
        ))}
      </OTPFieldPrimitive.Root>
    </>
  );
}

export { OtpInput };
