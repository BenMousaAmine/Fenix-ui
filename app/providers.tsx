"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "motion/react";
import { LookPanelProvider } from "@/components/showcase/look/look-panel";
import { LookProvider } from "@/components/showcase/look/look-provider";
import { siteToasterId } from "@/components/showcase/site-toast";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <MotionConfig reducedMotion="user">
        <LookProvider>
          <LookPanelProvider>{children}</LookPanelProvider>
          <Toaster id={siteToasterId} position="top-center" />
        </LookProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
