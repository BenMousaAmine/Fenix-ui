import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/components/showcase/site-links";
import { fontVariables } from "@/components/showcase/look/fonts";
import { lookById, siteCss, startLook } from "@/components/showcase/look/looks";
import { LensFilter } from "@/registry/fenix-ui/components/lens-filter";
import { LiquidGlassLens } from "@/registry/fenix-ui/components/liquid-glass-lens";
import { ThemeScript } from "@/registry/fenix-ui/components/theme-script";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  alternates: { canonical: "./" },
  title: "Fenix UI",
  description: "Foundations, components, effects, blocks and templates of the Fenix UI design system.",
};

const firstLookCss = siteCss(lookById(startLook).settings);

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: firstLookCss }} />
        <ThemeScript />
      </head>
      <body className="font-sans antialiased">
        <Providers>
          {children}
          <LensFilter />
          <LiquidGlassLens />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
