"use client";

import { ViewTransition, type ReactNode } from "react";

type PageTransitionProps = {
  children: ReactNode;
  variant?: "fade" | "slide" | "scale";
  name?: string;
};

function PageTransition({ children, variant = "fade", name }: PageTransitionProps) {
  const className = `fenix-${variant}`;
  return (
    <ViewTransition name={name} default={className} enter={className} exit={className}>
      {children}
    </ViewTransition>
  );
}

export { PageTransition };
