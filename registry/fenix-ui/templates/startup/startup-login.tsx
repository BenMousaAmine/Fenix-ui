"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AuthLayout } from "@/registry/fenix-ui/blocks/auth-layout";
import { LoginForm } from "@/registry/fenix-ui/blocks/login-form";
import { toast } from "@/registry/fenix-ui/ui/toast";
import { TemplateLink, useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

export default function StartupLogin() {
  const router = useRouter();
  const to = useTemplateHref();
  return (
    <AuthLayout brand="Orbit" quote={{ text: "Within two weeks we stopped chasing orders across three different Excel sheets.", author: "Martha Gill", role: "Founder, Gill Atelier" }}>
      <div className="flex flex-col gap-6">
        <TemplateLink href="/" className="inline-flex w-fit items-center gap-1.5 text-footnote text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Back to site
        </TemplateLink>
        <LoginForm
          signupHref={to("/login")}
          onLogin={async () => {
            await new Promise((resolve) => setTimeout(resolve, 600));
            toast.success("Signed in");
            router.push(to("/"));
          }}
        />
      </div>
    </AuthLayout>
  );
}
