"use client";

import { ArticlePage } from "@/registry/fenix-ui/blocks/article-page";
import { Cta } from "@/registry/fenix-ui/blocks/cta";
import { useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

export default function StartupArticolo() {
  const to = useTemplateHref();
  return (
    <>
      <ArticlePage
        related={[
          { title: "Come abbiamo ridotto i resi del 30%", href: to("/blog"), category: "Clienti", hue: 150 },
          { title: "Automazioni: cinque ricette da copiare", href: to("/blog"), category: "Guide", hue: 30 },
          { title: "Il nostro modo di lavorare da remoto", href: to("/blog"), category: "Team", hue: 262 },
        ]}
      />
      <Cta title="Vuoi provare Orbita sul tuo negozio?" primary={{ label: "Inizia gratis", href: to("/accesso") }} secondary={{ label: "Torna al blog", href: to("/blog") }} />
    </>
  );
}
