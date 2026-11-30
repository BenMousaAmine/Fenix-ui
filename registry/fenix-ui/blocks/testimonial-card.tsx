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
  { quote: "We replaced four tools with one. Monday morning now takes ten minutes.", name: "Emma Carter", role: "Operations manager", company: "Lumen", rating: 5 },
  { quote: "Support replies within minutes, from a real person. That had never happened to me with software.", name: "Mark Bennett", role: "Owner", company: "Atelier Bennett", rating: 5 },
  { quote: "Automations save us at least twelve hours a week. We measured.", name: "Sarah Collins", role: "Head of growth", company: "Orbitly", rating: 5 },
  { quote: "Finally, business software the team actually enjoys opening. The keyboard shortcuts are addictive.", name: "Luke Foster", role: "CTO", company: "Quanta", rating: 5 },
  { quote: "We opened our second store without hiring anyone in admin.", name: "Elena Martin", role: "Founder", company: "Vela Concept", rating: 5 },
  { quote: "Client reports are a link that is always up to date. No more PDFs on Friday night.", name: "Thomas Green", role: "Account director", company: "Studio Kairo", rating: 4 },
  { quote: "We migrated six years of data from Excel in one afternoon.", name: "Claire Robinson", role: "Finance and admin", company: "Nimbus Inc.", rating: 5 },
  { quote: "The mobile app is as fast as the desktop one. Our field technicians actually use it.", name: "Andrew Cole", role: "Head of services", company: "Halcyon", rating: 5 },
  { quote: "Pricing is clear and grows with us. No surprises at the end of the year.", name: "Frances Gale", role: "CFO", company: "Tessera", rating: 5 },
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
        <span className="flex gap-0.5 text-fenix-amber-9" aria-label={`${testimonial.rating} out of 5 stars`}>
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
