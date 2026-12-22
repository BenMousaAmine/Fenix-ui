"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { LookPanelProvider } from "@/components/showcase/look/look-panel";
import { LookProvider } from "@/components/showcase/look/look-provider";
import { siteToasterId } from "@/components/showcase/site-toast";
import { MotionProvider } from "@/registry/fenix-ui/components/motion-provider";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <MotionProvider>
        <LookProvider>
          <LookPanelProvider>{children}</LookPanelProvider>
          <Toaster id={siteToasterId} position="top-center" />
        </LookProvider>
      </MotionProvider>
    </ThemeProvider>
  );
}
