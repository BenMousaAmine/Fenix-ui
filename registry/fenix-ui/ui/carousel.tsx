"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentProps, type KeyboardEvent } from "react";
import { useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/fenix-ui/ui/button";

type CarouselState = {
  index: number;
  count: number;
  canPrevious: boolean;
  canNext: boolean;
};

type CarouselContextValue = CarouselState & {
  viewportRef: (node: HTMLDivElement | null) => void;
  scrollTo: (index: number) => void;
  previous: () => void;
  next: () => void;
  pause: (paused: boolean) => void;
};

const CarouselContext = createContext<CarouselContextValue | null>(null);

function useCarousel(): CarouselContextValue {
  const context = useContext(CarouselContext);
  if (!context) throw new Error("I pezzi del Carousel vanno usati dentro Carousel.");
  return context;
}

type CarouselProps = ComponentProps<"section"> & {
  autoplay?: number;
  loop?: boolean;
  label?: string;
};

function Carousel({ autoplay, loop = false, label = "Carosello", className, children, onMouseEnter, onMouseLeave, onFocus, onBlur, ...props }: CarouselProps) {
  const reduce = useReducedMotion();
  const viewport = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<CarouselState>({ index: 0, count: 0, canPrevious: false, canNext: false });
  const [paused, setPaused] = useState(false);

  const items = () => Array.from(viewport.current?.querySelectorAll<HTMLElement>("[data-slot=carousel-item]") ?? []);

  const update = useCallback(() => {
    const node = viewport.current;
    if (!node) return;
    const list = Array.from(node.querySelectorAll<HTMLElement>("[data-slot=carousel-item]"));
    const start = node.scrollLeft;
    const base = list[0]?.offsetLeft ?? 0;
    let index = 0;
    let best = Infinity;
    list.forEach((item, position) => {
      const distance = Math.abs(item.offsetLeft - base - start);
      if (distance < best) {
        best = distance;
        index = position;
      }
    });
    const max = node.scrollWidth - node.clientWidth;
    const next = { index, count: list.length, canPrevious: start > 2, canNext: start < max - 2 };
    setState((current) => (current.index === next.index && current.count === next.count && current.canPrevious === next.canPrevious && current.canNext === next.canNext ? current : next));
  }, []);

  const scrollTo = useCallback(
    (target: number) => {
      const node = viewport.current;
      const list = items();
      const item = list[Math.max(0, Math.min(list.length - 1, target))];
      if (!node || !item || !list[0]) return;
      node.scrollTo({ left: item.offsetLeft - list[0].offsetLeft, behavior: reduce ? "auto" : "smooth" });
    },
    [reduce],
  );

  const previous = useCallback(() => {
    if (state.canPrevious) scrollTo(state.index - 1);
    else if (loop) scrollTo(state.count - 1);
  }, [loop, scrollTo, state.canPrevious, state.count, state.index]);

  const next = useCallback(() => {
    if (state.canNext) scrollTo(state.index + 1);
    else if (loop) scrollTo(0);
  }, [loop, scrollTo, state.canNext, state.index]);

  const viewportRef = useCallback(
    (node: HTMLDivElement | null) => {
      viewport.current = node;
      if (!node) return;
      const resize = new ResizeObserver(update);
      resize.observe(node);
      const mutation = new MutationObserver(update);
      mutation.observe(node, { childList: true, subtree: true });
      node.addEventListener("scroll", update, { passive: true });
      return () => {
        resize.disconnect();
        mutation.disconnect();
        node.removeEventListener("scroll", update);
      };
    },
    [update],
  );

  useEffect(() => {
    if (!autoplay || reduce || paused) return;
    const timer = window.setInterval(() => {
      const node = viewport.current;
      if (!node) return;
      const atEnd = node.scrollLeft >= node.scrollWidth - node.clientWidth - 2;
      const list = items();
      const current = list.findIndex((item) => list[0] && item.offsetLeft - list[0].offsetLeft >= node.scrollLeft - 2);
      scrollTo(atEnd ? 0 : Math.max(0, current) + 1);
    }, autoplay);
    return () => window.clearInterval(timer);
  }, [autoplay, reduce, paused, scrollTo]);

  return (
    <CarouselContext.Provider value={{ ...state, viewportRef, scrollTo, previous, next, pause: setPaused }}>
      <section
        data-slot="carousel"
        aria-roledescription="carosello"
        aria-label={label}
        className={cn("relative flex min-w-0 flex-col gap-3", className)}
        onMouseEnter={(event) => {
          setPaused(true);
          onMouseEnter?.(event);
        }}
        onMouseLeave={(event) => {
          setPaused(false);
          onMouseLeave?.(event);
        }}
        onFocus={(event) => {
          setPaused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setPaused(false);
          onBlur?.(event);
        }}
        {...props}
      >
        {children}
        <p className="sr-only" aria-live="polite">
          {state.count ? `Slide ${state.index + 1} di ${state.count}` : ""}
        </p>
      </section>
    </CarouselContext.Provider>
  );
}

function CarouselContent({ className, ...props }: ComponentProps<"div">) {
  const { viewportRef, previous, next } = useCarousel();
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  };
  return (
    <div
      ref={viewportRef}
      data-slot="carousel-content"
      tabIndex={0}
      onKeyDown={onKeyDown}
      className={cn(
        "-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-1 py-1 outline-none [scrollbar-width:none] focus-visible:ring-3 focus-visible:ring-ring/50 rounded-2xl [&::-webkit-scrollbar]:hidden",
        className,
      )}
      {...props}
    />
  );
}

function CarouselItem({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="carousel-item" role="group" aria-roledescription="slide" className={cn("min-w-0 shrink-0 grow-0 basis-full snap-start", className)} {...props} />;
}

function CarouselPrevious({ className, ...props }: ComponentProps<typeof Button>) {
  const { previous, canPrevious } = useCarousel();
  return (
    <Button variant="outline" size="icon-sm" shape="pill" aria-label="Slide precedente" onClick={previous} disabled={!canPrevious} className={className} {...props}>
      <ChevronLeft />
    </Button>
  );
}

function CarouselNext({ className, ...props }: ComponentProps<typeof Button>) {
  const { next, canNext } = useCarousel();
  return (
    <Button variant="outline" size="icon-sm" shape="pill" aria-label="Slide successiva" onClick={next} disabled={!canNext} className={className} {...props}>
      <ChevronRight />
    </Button>
  );
}

function CarouselDots({ className }: { className?: string }) {
  const { count, index, scrollTo } = useCarousel();
  return (
    <div data-slot="carousel-dots" className={cn("flex items-center justify-center gap-1.5", className)}>
      {Array.from({ length: count }, (_, position) => (
        <button
          key={position}
          type="button"
          aria-label={`Vai alla slide ${position + 1} di ${count}`}
          aria-current={position === index ? "true" : undefined}
          onClick={() => scrollTo(position)}
          className={cn(
            "h-1.5 rounded-full outline-none transition-[width,background-color] duration-[var(--fenix-duration-snappy)] ease-spring focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
            position === index ? "w-5 bg-primary" : "w-1.5 bg-fenix-gray-7 hover:bg-fenix-gray-8",
          )}
        />
      ))}
    </div>
  );
}

export { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious, useCarousel };
