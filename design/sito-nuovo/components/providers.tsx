"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { LookProvider } from "@/components/look/look-provider";
import { Toaster } from "@/components/ui/toast";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LookProvider>
        {children}
        <Toaster position="top-center" />
      </LookProvider>
    </MotionConfig>
  );
}
