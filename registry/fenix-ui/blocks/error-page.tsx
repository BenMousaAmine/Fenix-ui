import type { ReactNode } from "react";
import { ArrowLeft, RotateCcw, Search, Wrench, WifiOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/registry/fenix-ui/ui/button";

export type ErrorKind = "404" | "500" | "offline" | "maintenance";

const copy: Record<ErrorKind, { code: string; title: string; text: string; icon: ReactNode }> = {
  "404": { code: "404", title: "This page doesn't exist", text: "The link may be old or the address may have a typo. Search for what you need or go back home.", icon: <Search /> },
  "500": { code: "500", title: "Something broke on our end", text: "It's not your fault. The team has already been notified: try again in a moment.", icon: <RotateCcw /> },
  offline: { code: "Offline", title: "You're offline", text: "Check your Wi-Fi or cellular data. Changes you make now will be saved as soon as you're back online.", icon: <WifiOff /> },
  maintenance: { code: "Paused", title: "Maintenance in progress", text: "We're updating the service to make it faster. We'll be back online by 10:30 AM.", icon: <Wrench /> },
};

type ErrorPageProps = {
  kind?: ErrorKind;
  homeHref?: string;
  statusHref?: string;
  onRetry?: () => void;
  className?: string;
};

function ErrorPage({ kind = "404", homeHref = "/", statusHref, onRetry, className }: ErrorPageProps) {
  const content = copy[kind];
  return (
    <section data-slot="error-page" aria-labelledby={`error-${kind}`} className={cn("relative isolate flex min-h-[32rem] flex-col items-center justify-center overflow-hidden px-6 py-16 text-center", className)}>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_35%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent_60%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(circle_at_50%_40%,black,transparent_70%)]" />
      <span className="flex size-12 items-center justify-center rounded-2xl bg-card text-primary shadow-sm ring-1 ring-border [&_svg]:size-5">{content.icon}</span>
      <p className="mt-6 bg-linear-to-b from-foreground to-foreground/30 bg-clip-text text-[clamp(4rem,14vw,8rem)] font-semibold leading-none tracking-tighter text-transparent tabular-nums" aria-hidden="true">
        {content.code}
      </p>
      <h1 id={`error-${kind}`} className="mt-4 text-title-lg text-balance">
        {content.title}
      </h1>
      <p className="mt-3 max-w-md text-body text-muted-foreground text-pretty">{content.text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {(kind === "500" || kind === "offline") && onRetry ? (
          <Button onClick={onRetry}>
            <RotateCcw />
            Try again
          </Button>
        ) : null}
        <a href={homeHref} className={buttonVariants({ variant: kind === "404" || kind === "maintenance" ? "primary" : "outline" })}>
          <ArrowLeft />
          Back to home
        </a>
        {statusHref && (
          <a href={statusHref} className={buttonVariants({ variant: "ghost" })}>
            Service status
          </a>
        )}
      </div>
    </section>
  );
}

export { ErrorPage };
