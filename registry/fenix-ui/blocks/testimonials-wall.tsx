"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { TestimonialCard, demoTestimonials, type Testimonial } from "@/registry/fenix-ui/blocks/testimonial-card";
import { Button } from "@/registry/fenix-ui/ui/button";

type TestimonialsWallProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  testimonials?: ReadonlyArray<Testimonial>;
  collapsedHeight?: string;
  className?: string;
};

function TestimonialsWall({
  eyebrow = "Testimonials",
  title = "Loved by the people who use it every day",
  description = "More than 2,000 reviews with an average of 4.9 out of 5.",
  testimonials = demoTestimonials,
  collapsedHeight = "40rem",
  className,
}: TestimonialsWallProps) {
  const [expanded, setExpanded] = useState(false);
  return (
    <section data-slot="testimonials-wall" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="relative mt-14">
          <div id="testimonials-wall-list" className="overflow-hidden transition-[max-height] duration-500 ease-fenix-out" style={{ maxHeight: expanded ? "none" : collapsedHeight }}>
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.name} testimonial={testimonial} className="mb-4 break-inside-avoid" />
              ))}
            </div>
          </div>
          {!expanded && (
            <div className="absolute inset-x-0 bottom-0 flex h-48 items-end justify-center bg-linear-to-t from-background via-background/80 to-transparent pb-2">
              <Button variant="outline" onClick={() => setExpanded(true)} aria-controls="testimonials-wall-list" aria-expanded={false}>
                Show all
                <ChevronDown />
              </Button>
            </div>
          )}
        </div>
      </BlockContainer>
    </section>
  );
}

export { TestimonialsWall };
