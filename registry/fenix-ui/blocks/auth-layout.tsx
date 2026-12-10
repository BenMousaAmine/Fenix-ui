"use client";

import { Suspense, type ReactNode } from "react";
import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { ShaderBackground } from "@/registry/fenix-ui/effects/shader-background";

type AuthLayoutProps = {
  children: ReactNode;
  brand?: string;
  quote?: { text: string; author: string; role: string };
  side?: "left" | "right";
  className?: string;
};

function CurrentYear() {
  return new Date().getFullYear();
}

function AuthLayout({
  children,
  brand = "Fenix",
  quote = { text: "In one week we cut four spreadsheets and two apps out of the team's routine.", author: "Emma Carter", role: "Operations manager, Lumen" },
  side = "right",
  className,
}: AuthLayoutProps) {
  return (
    <div data-slot="auth-layout" className={cn("grid min-h-svh lg:grid-cols-2", className)}>
      <div className={cn("flex flex-col px-[var(--fenix-gutter)] py-8", side === "left" && "lg:order-2")}>
        <a href="#" className="flex w-fit items-center gap-2 text-title-sm font-semibold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Zap className="size-4" aria-hidden="true" />
          </span>
          {brand}
        </a>
        <div className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-sm">{children}</div>
        </div>
        <p className="text-caption text-muted-foreground">
          ©{" "}
          <Suspense fallback={null}>
            <CurrentYear />
          </Suspense>{" "}
          {brand}. We protect your data with encryption and servers in the US.
        </p>
      </div>
      <ShaderBackground shader="grain-blob" colors={["#2b6bff", "#7c5cff", "#22b8cf"]} background="#05060d" className="hidden flex-col justify-end p-10 text-fenix-white lg:flex">
        <div aria-hidden="true" className="absolute inset-0 -z-[5] bg-[linear-gradient(to_top,rgb(0_0_0/0.7),transparent_60%)]" />
        <figure data-material="liquid-clear" className="flex max-w-lg flex-col gap-4 rounded-3xl border-solid p-6">
          <blockquote className="text-title text-balance">&ldquo;{quote.text}&rdquo;</blockquote>
          <figcaption className="text-body-sm text-white/75">
            <span className="font-medium text-white">{quote.author}</span> · {quote.role}
          </figcaption>
        </figure>
      </ShaderBackground>
    </div>
  );
}

function AuthHeading({ title, description }: { title: string; description?: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-title-lg">{title}</h1>
      {description && <p className="text-body-sm text-muted-foreground">{description}</p>}
    </div>
  );
}

function AuthDivider({ label = "or" }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 text-caption text-muted-foreground" role="separator">
      <span className="h-px flex-1 bg-border" />
      {label}
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

export { AuthDivider, AuthHeading, AuthLayout };
