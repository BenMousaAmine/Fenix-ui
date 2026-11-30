"use client";

import type { ReactNode } from "react";
import { AnnouncementBar } from "@/registry/fenix-ui/blocks/announcement-bar";
import { Footer } from "@/registry/fenix-ui/blocks/footer";
import { LandingNavbar } from "@/registry/fenix-ui/blocks/landing-navbar";
import { Toaster } from "@/registry/fenix-ui/ui/toast";
import { TemplateBase, useTemplateHref, useTemplatePath } from "@/registry/fenix-ui/templates/template-link";

function Frame({ children }: { children: ReactNode }) {
  const to = useTemplateHref();
  const path = useTemplatePath();
  if (path === "/login") return <main id="content">{children}</main>;
  return (
    <>
      <AnnouncementBar badge="New" message="AI automations are here: see what changes" href={to("/changelog")} linkLabel="Changelog" storageKey={null} />
      <LandingNavbar
        brand="Orbit"
        links={[
          { label: "Product", href: to("/") },
          { label: "Pricing", href: to("/pricing") },
          { label: "Changelog", href: to("/changelog") },
          { label: "Blog", href: to("/blog") },
          { label: "Contact", href: to("/contact") },
        ]}
        signIn={{ label: "Sign in", href: to("/login") }}
        cta={{ label: "Try for free", href: to("/login") }}
      />
      <main id="content">{children}</main>
      <Footer
        brand="Orbit"
        tagline="The operations platform for teams that sell online. Made in the USA."
        columns={[
          { title: "Product", links: [{ label: "Features", href: to("/") }, { label: "Pricing", href: to("/pricing") }, { label: "Changelog", href: to("/changelog"), badge: "New" }] },
          { title: "Resources", links: [{ label: "Blog", href: to("/blog") }, { label: "Guides", href: to("/blog/article") }, { label: "Status", href: "#" }] },
          { title: "Company", links: [{ label: "Contact", href: to("/contact") }, { label: "Careers", href: "#" }, { label: "Privacy", href: "#" }] },
        ]}
        legal="Orbit Inc. · 123 Market Street, New York, NY 10001"
        bigWordmark
      />
    </>
  );
}

function StartupShell({ base, children }: { base: string; children: ReactNode }) {
  return (
    <TemplateBase base={base}>
      <Frame>{children}</Frame>
      <Toaster position="bottom-right" />
    </TemplateBase>
  );
}

export { StartupShell };
