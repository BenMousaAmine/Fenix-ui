"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { demoTestimonials, type Testimonial } from "@/registry/fenix-ui/blocks/testimonial-card";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";

type TestimonialsCarouselProps = {
  testimonials?: ReadonlyArray<Testimonial>;
  interval?: number;
  className?: string;
};

function TestimonialsCarousel({ testimonials = demoTestimonials.slice(0, 5), interval = 6000, className }: TestimonialsCarouselProps) {
  const reduce = useReducedMotion();
  const [[index, direction], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;
  const go = useCallback((step: number) => setState(([current]) => [(current + step + count) % count, step]), [count]);

  useEffect(() => {
    if (paused || reduce || count < 2) return;
    const timer = window.setInterval(() => go(1), interval);
    return () => window.clearInterval(timer);
  }, [paused, reduce, go, interval, count]);

  const current = testimonials[index];

  return (
    <section
      data-slot="testimonials-carousel"
      aria-roledescription="carosello"
      aria-label="Testimonianze"
      className={cn("py-20 sm:py-28", className)}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <BlockContainer className="flex flex-col items-center text-center">
        <Quote className="size-10 text-fenix-blue-6" aria-hidden="true" />
        <div className="relative mt-6 grid min-h-56 w-full max-w-3xl place-items-center overflow-hidden" aria-live={paused ? "polite" : "off"}>
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            {current && (
              <motion.figure
                key={index}
                custom={direction}
                variants={{
                  enter: (dir: number) => ({ opacity: 0, x: dir * 60, filter: "blur(6px)" }),
                  center: { opacity: 1, x: 0, filter: "blur(0px)" },
                  exit: (dir: number) => ({ opacity: 0, x: dir * -60, filter: "blur(6px)" }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={spring.smooth}
                className="col-start-1 row-start-1 flex flex-col items-center gap-8"
                aria-roledescription="slide"
                aria-label={`${index + 1} di ${count}`}
              >
                <blockquote className="text-balance text-title-lg sm:text-display-sm">&ldquo;{current.quote}&rdquo;</blockquote>
                <figcaption className="flex flex-col">
                  <span className="text-body font-medium">{current.name}</span>
                  <span className="text-body-sm text-muted-foreground">
                    {current.role}, {current.company}
                  </span>
                </figcaption>
              </motion.figure>
            )}
          </AnimatePresence>
        </div>
        <div className="mt-10 flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => go(-1)} aria-label="Testimonianza precedente">
            <ChevronLeft />
          </Button>
          <div className="flex gap-1.5">
            {testimonials.map((testimonial, dot) => (
              <button
                key={testimonial.name}
                type="button"
                aria-label={`Vai alla testimonianza ${dot + 1}`}
                aria-current={dot === index ? "true" : undefined}
                onClick={() => setState([dot, dot > index ? 1 : -1])}
                className="relative h-1.5 w-6 overflow-hidden rounded-full bg-fenix-gray-5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {dot === index && (
                  <motion.span
                    key={`${index}-${paused}`}
                    className="absolute inset-y-0 left-0 rounded-full bg-primary"
                    initial={{ width: reduce || paused ? "100%" : "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: reduce || paused ? 0 : interval / 1000, ease: "linear" }}
                  />
                )}
              </button>
            ))}
          </div>
          <Button variant="outline" size="icon" onClick={() => go(1)} aria-label="Testimonianza successiva">
            <ChevronRight />
          </Button>
        </div>
      </BlockContainer>
    </section>
  );
}

export { TestimonialsCarousel };
