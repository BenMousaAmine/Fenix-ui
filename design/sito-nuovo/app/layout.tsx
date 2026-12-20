import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LensFilter } from "@/components/lens-filter";
import { Providers } from "@/components/providers";
import { fontVariables } from "@/lib/fonts";
import { lookById, siteCss, startLook } from "@/lib/looks";
import { scopeCss } from "@/lib/scope";
import { worlds } from "@/lib/worlds";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fenix UI, landing e documentazione",
  other: {
    "claude:search":
      "Clickable design of the new Fenix UI website: the landing page and its documentation. The landing opens on a wall of live interface pieces, and a side panel lets visitors change look, light, color, corners, font and glass for the whole site, then copy the theme. Below are three example products, pieces with code, six templates and the install commands",
  },
};

const start = lookById(startLook);

const worldCss = worlds.map((world) => scopeCss(`.world-${world.id}`, world.theme)).join("\n");

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${fontVariables} ${start.settings.dark ? "dark" : ""}`} suppressHydrationWarning>
      <head>
        <style id="fenix-look" dangerouslySetInnerHTML={{ __html: siteCss(start.settings) }} />
        <style dangerouslySetInnerHTML={{ __html: worldCss }} />
      </head>
      <body className="font-sans antialiased">
        <Providers>
          {children}
          <LensFilter />
        </Providers>
      </body>
    </html>
  );
}
