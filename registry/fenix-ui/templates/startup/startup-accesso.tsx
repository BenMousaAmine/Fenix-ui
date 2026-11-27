"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AuthLayout } from "@/registry/fenix-ui/blocks/auth-layout";
import { LoginForm } from "@/registry/fenix-ui/blocks/login-form";
import { toast } from "@/registry/fenix-ui/ui/toast";
import { TemplateLink, useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

export default function StartupAccesso() {
  const router = useRouter();
  const to = useTemplateHref();
  return (
    <AuthLayout brand="Orbita" quote={{ text: "In due settimane abbiamo smesso di inseguire gli ordini su tre fogli Excel diversi.", author: "Marta Galli", role: "Fondatrice, Bottega Galli" }}>
      <div className="flex flex-col gap-6">
        <TemplateLink href="/" className="inline-flex w-fit items-center gap-1.5 text-footnote text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Torna al sito
        </TemplateLink>
        <LoginForm
          signupHref={to("/accesso")}
          onLogin={async () => {
            await new Promise((resolve) => setTimeout(resolve, 600));
            toast.success("Accesso effettuato");
            router.push(to("/"));
          }}
        />
      </div>
    </AuthLayout>
  );
}
