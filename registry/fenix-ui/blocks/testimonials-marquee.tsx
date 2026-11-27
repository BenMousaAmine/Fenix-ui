import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { TestimonialCard, demoTestimonials, type Testimonial } from "@/registry/fenix-ui/blocks/testimonial-card";
import { Marquee } from "@/registry/fenix-ui/effects/marquee";

type TestimonialsMarqueeProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  testimonials?: ReadonlyArray<Testimonial>;
  className?: string;
};

function TestimonialsMarquee({
  eyebrow = "Dicono di noi",
  title = "Migliaia di team, una sola opinione",
  description = "Recensioni vere, raccolte dopo almeno tre mesi di utilizzo.",
  testimonials = demoTestimonials,
  className,
}: TestimonialsMarqueeProps) {
  const half = Math.ceil(testimonials.length / 2);
  return (
    <section data-slot="testimonials-marquee" className={cn("overflow-hidden py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      </BlockContainer>
      <div className="mt-14 flex flex-col gap-4">
        <Marquee duration={60} gap="1rem" fade pauseOnHover label="Testimonianze, prima fila">
          {testimonials.slice(0, half).map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} className="w-80 shrink-0 sm:w-96" />
          ))}
        </Marquee>
        <Marquee duration={60} gap="1rem" reverse fade pauseOnHover label="Testimonianze, seconda fila">
          {testimonials.slice(half).map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} className="w-80 shrink-0 sm:w-96" />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

export { TestimonialsMarquee };
