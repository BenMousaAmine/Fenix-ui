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
  if (path === "/accesso") return <main id="contenuto">{children}</main>;
  return (
    <>
      <AnnouncementBar badge="Novità" message="Arrivano le automazioni con l'AI: leggi cosa cambia" href={to("/changelog")} linkLabel="Changelog" storageKey={null} />
      <LandingNavbar
        brand="Orbita"
        links={[
          { label: "Prodotto", href: to("/") },
          { label: "Prezzi", href: to("/prezzi") },
          { label: "Changelog", href: to("/changelog") },
          { label: "Blog", href: to("/blog") },
          { label: "Contatti", href: to("/contatti") },
        ]}
        signIn={{ label: "Accedi", href: to("/accesso") }}
        cta={{ label: "Prova gratis", href: to("/accesso") }}
      />
      <main id="contenuto">{children}</main>
      <Footer
        brand="Orbita"
        tagline="Il gestionale per team che vendono online. Fatto in Italia."
        columns={[
          { title: "Prodotto", links: [{ label: "Funzioni", href: to("/") }, { label: "Prezzi", href: to("/prezzi") }, { label: "Changelog", href: to("/changelog"), badge: "Nuovo" }] },
          { title: "Risorse", links: [{ label: "Blog", href: to("/blog") }, { label: "Guide", href: to("/blog/articolo") }, { label: "Stato dei servizi", href: "#" }] },
          { title: "Azienda", links: [{ label: "Contatti", href: to("/contatti") }, { label: "Lavora con noi", href: "#" }, { label: "Privacy", href: "#" }] },
        ]}
        legal="Orbita Srl · Via di Esempio 1, Milano"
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
