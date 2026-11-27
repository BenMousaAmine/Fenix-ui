"use client";

import { useEffect, useState } from "react";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Progress, ProgressLabel, ProgressValue } from "@/registry/fenix-ui/ui/progress";
import { Skeleton } from "@/registry/fenix-ui/ui/skeleton";
import { Spinner } from "@/registry/fenix-ui/ui/spinner";
import { toast } from "@/registry/fenix-ui/ui/toast";

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export function UiFeedback() {
  const [upload, setUpload] = useState(35);

  useEffect(() => {
    const id = window.setInterval(() => setUpload((value) => (value >= 100 ? 10 : value + 15)), 1400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="flex flex-col gap-4">
        <span className="font-mono text-caption text-muted-foreground">toast</span>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => toast.success("Pagamento inviato", { description: "€ 120,00 a Giulia Rossi" })}>
            Successo
          </Button>
          <Button variant="outline" onClick={() => toast.error("Carta rifiutata", { description: "Controlla i dati o usa un'altra carta." })}>
            Errore
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast("Progetto archiviato", {
                action: { label: "Annulla", onClick: () => toast("Progetto ripristinato") },
              })
            }
          >
            Con annulla
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.promise(wait(1800), {
                loading: "Esporto il report…",
                success: "Report pronto",
                error: "Esportazione non riuscita",
              })
            }
          >
            In attesa
          </Button>
        </div>
        <span className="mt-4 font-mono text-caption text-muted-foreground">progress</span>
        <Progress value={upload}>
          <ProgressLabel>Caricamento file</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Progress value={null} aria-label="Sincronizzazione in corso">
          <ProgressLabel>Sincronizzazione</ProgressLabel>
        </Progress>
        <span className="mt-4 font-mono text-caption text-muted-foreground">spinner</span>
        <div className="flex items-center gap-4 text-muted-foreground">
          <Spinner />
          <Spinner className="size-6" />
          <Spinner className="size-8 text-primary" />
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <span className="font-mono text-caption text-muted-foreground">skeleton</span>
        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-3.5 w-1/3" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
          <Skeleton className="h-32 w-full rounded-xl" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-8 w-20" />
          </div>
        </div>
      </div>
    </div>
  );
}
