import type { ComponentProps, ReactNode } from "react";
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";
import { cn } from "@/lib/utils";

type AlertTone = "neutral" | "info" | "success" | "warning" | "danger";
type AlertAppearance = "soft" | "outline" | "solid";

const icons: Record<AlertTone, ReactNode> = {
  neutral: <Info />,
  info: <Info />,
  success: <CircleCheck />,
  warning: <TriangleAlert />,
  danger: <CircleAlert />,
};

const styles: Record<AlertAppearance, Record<AlertTone, string>> = {
  soft: {
    neutral: "border-transparent bg-muted text-foreground",
    info: "border-transparent bg-info-soft text-info-text",
    success: "border-transparent bg-success-soft text-success-text",
    warning: "border-transparent bg-warning-soft text-warning-text",
    danger: "border-transparent bg-danger-soft text-danger-text",
  },
  outline: {
    neutral: "border-border bg-card text-foreground [&>[data-slot=alert-icon]]:text-muted-foreground",
    info: "border-fenix-blue-7 bg-card text-foreground [&>[data-slot=alert-icon]]:text-info-text",
    success: "border-fenix-green-7 bg-card text-foreground [&>[data-slot=alert-icon]]:text-success-text",
    warning: "border-fenix-amber-7 bg-card text-foreground [&>[data-slot=alert-icon]]:text-warning-text",
    danger: "border-fenix-red-7 bg-card text-foreground [&>[data-slot=alert-icon]]:text-danger-text",
  },
  solid: {
    neutral: "border-transparent bg-fenix-gray-12 text-fenix-gray-1",
    info: "border-transparent bg-info text-info-foreground",
    success: "border-transparent bg-success text-success-foreground",
    warning: "border-transparent bg-warning text-warning-foreground",
    danger: "border-transparent bg-destructive text-destructive-foreground",
  },
};

type AlertProps = ComponentProps<"div"> & {
  tone?: AlertTone;
  appearance?: AlertAppearance;
  icon?: ReactNode | false;
  onClose?: () => void;
  closeLabel?: string;
};

function Alert({ className, tone = "info", appearance = "soft", icon, onClose, closeLabel = "Chiudi l'avviso", role, children, ...props }: AlertProps) {
  return (
    <div
      data-slot="alert"
      data-tone={tone}
      data-appearance={appearance}
      role={role ?? (tone === "danger" || tone === "warning" ? "alert" : "status")}
      className={cn("relative flex w-full items-start gap-3 rounded-2xl border p-4 text-body-sm", styles[appearance][tone], className)}
      {...props}
    >
      {icon !== false && (
        <span data-slot="alert-icon" aria-hidden="true" className="flex h-5 shrink-0 items-center [&_svg]:size-4.5">
          {icon ?? icons[tone]}
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-1">{children}</div>
      {onClose && (
        <button
          type="button"
          aria-label={closeLabel}
          onClick={onClose}
          className="fenix-press -m-1 flex size-7 shrink-0 items-center justify-center rounded-lg opacity-70 outline-none transition-[opacity,background-color] duration-150 hover:bg-current/10 hover:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-4"
        >
          <X />
        </button>
      )}
    </div>
  );
}

function AlertTitle({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="alert-title" className={cn("font-medium leading-5", className)} {...props} />;
}

function AlertDescription({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="alert-description" className={cn("text-pretty opacity-90 in-data-[appearance=outline]:text-muted-foreground in-data-[appearance=outline]:opacity-100", className)} {...props} />;
}

function AlertActions({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="alert-actions" className={cn("mt-2 flex flex-wrap items-center gap-2", className)} {...props} />;
}

export { Alert, AlertActions, AlertDescription, AlertTitle };
export type { AlertAppearance, AlertTone };
