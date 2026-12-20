import { buttonVariants } from "@/components/ui/button";

export function Unchanged() {
  return (
    <section lang="it" aria-labelledby="unchanged" className="flex min-h-[70dvh] flex-col items-start justify-center bg-background px-[var(--fenix-gutter)] py-16">
      <h1 id="unchanged" className="max-w-[20ch] text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.03em]">
        Questa pagina resta quella di oggi.
      </h1>
      <p className="mt-4 max-w-[56ch] text-body-lg text-muted-foreground">Blocchi, modelli ed effetti esistono già sul sito. Prendono la testata, gli stili e il pannello nuovi, senza cambiare contenuto. Non li ho ridisegnati qui.</p>
      <a href="#home" className={buttonVariants({ size: "lg", className: "mt-6" })}>
        Torna alla landing
      </a>
    </section>
  );
}
