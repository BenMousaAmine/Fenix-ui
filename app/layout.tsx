import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { LensFilter } from "@/registry/fenix-ui/components/lens-filter";
import { LiquidGlassLens } from "@/registry/fenix-ui/components/liquid-glass-lens";
import { ThemeScript } from "@/registry/fenix-ui/components/theme-script";
import { Providers } from "./providers";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fenix UI",
  description: "Foundations, components, effects, blocks and templates of the Fenix UI design system.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="font-sans antialiased">
        <Providers>
          {children}
          <LensFilter />
          <LiquidGlassLens />
        </Providers>
      </body>
    </html>
  );
}
