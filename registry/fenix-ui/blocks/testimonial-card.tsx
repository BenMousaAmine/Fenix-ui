import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  rating?: number;
};

const demoTestimonials: ReadonlyArray<Testimonial> = [
  { quote: "Abbiamo sostituito quattro strumenti con uno solo. Il lunedì mattina ora dura dieci minuti.", name: "Giulia Rinaldi", role: "Operations manager", company: "Lumen", rating: 5 },
  { quote: "Il supporto risponde in italiano in pochi minuti. Non mi era mai successo con un software.", name: "Marco Bellini", role: "Titolare", company: "Bottega Bellini", rating: 5 },
  { quote: "Le automazioni ci fanno risparmiare almeno dodici ore a settimana, misurate.", name: "Sara Conti", role: "Head of growth", company: "Orbitly", rating: 5 },
  { quote: "Finalmente un gestionale che il team apre volentieri. Le scorciatoie da tastiera sono una droga.", name: "Luca Ferri", role: "CTO", company: "Quanta", rating: 5 },
  { quote: "Abbiamo aperto il secondo negozio senza assumere nessuno in amministrazione.", name: "Elena Marino", role: "Fondatrice", company: "Vela Concept", rating: 5 },
  { quote: "I report per i clienti sono un link sempre aggiornato. Niente più PDF il venerdì sera.", name: "Tommaso Greco", role: "Account director", company: "Studio Kairo", rating: 4 },
  { quote: "Migrazione da Excel fatta in un pomeriggio, con i dati di sei anni.", name: "Chiara Romano", role: "Amministrazione", company: "Nimbus Srl", rating: 5 },
  { quote: "L'app mobile è veloce quanto quella desktop. I tecnici in giro la usano davvero.", name: "Andrea Costa", role: "Responsabile servizi", company: "Halcyon", rating: 5 },
  { quote: "Il prezzo è chiaro e cresce con noi. Nessuna sorpresa a fine anno.", name: "Francesca Gallo", role: "CFO", company: "Tessera", rating: 5 },
];

function initialsOf(name: string): string {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function hueOf(name: string): number {
  return Array.from(name).reduce((total, char) => total + char.charCodeAt(0) * 13, 0) % 360;
}

type TestimonialCardProps = {
  testimonial: Testimonial;
  size?: "md" | "lg";
  className?: string;
};

function TestimonialCard({ testimonial, size = "md", className }: TestimonialCardProps) {
  return (
    <figure data-slot="testimonial-card" className={cn("flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-xs", className)}>
      {testimonial.rating !== undefined && (
        <span className="flex gap-0.5 text-fenix-amber-9" aria-label={`${testimonial.rating} stelle su 5`}>
          {Array.from({ length: 5 }, (_, index) => (
            <Star key={index} aria-hidden="true" className={cn("size-4", index < (testimonial.rating ?? 0) ? "fill-current" : "text-fenix-gray-6")} />
          ))}
        </span>
      )}
      <blockquote className={cn("text-pretty", size === "lg" ? "text-title-lg" : "text-body")}>&ldquo;{testimonial.quote}&rdquo;</blockquote>
      <figcaption className="mt-auto flex items-center gap-3">
        <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full text-footnote font-medium text-white" style={{ background: `linear-gradient(135deg, oklch(0.68 0.15 ${hueOf(testimonial.name)}), oklch(0.48 0.16 ${hueOf(testimonial.name) + 40}))` }}>
          {initialsOf(testimonial.name)}
        </span>
        <span className="flex flex-col">
          <span className="text-body-sm font-medium">{testimonial.name}</span>
          <span className="text-footnote text-muted-foreground">
            {testimonial.role}, {testimonial.company}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export { TestimonialCard, demoTestimonials };
export type { Testimonial };
