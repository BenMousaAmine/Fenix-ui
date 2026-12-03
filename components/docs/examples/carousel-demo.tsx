import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "@/registry/fenix-ui/ui/carousel";

const slides = [
  { title: "Liquid Glass", text: "A material that bends the light behind it.", hue: 250 },
  { title: "Blocks", text: "Over 100 sections ready to paste.", hue: 160 },
  { title: "Templates", text: "Whole sites and app screens.", hue: 20 },
  { title: "Dark mode", text: "Every token tuned for both themes.", hue: 300 },
];

export default function CarouselDemo() {
  return (
    <Carousel autoplay={4000} loop label="What's new" className="w-full max-w-lg">
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide.title}>
            <div
              className="flex aspect-[16/10] flex-col justify-end gap-1 rounded-2xl p-6 text-white"
              style={{ background: `linear-gradient(135deg, oklch(0.62 0.2 ${slide.hue}), oklch(0.42 0.16 ${slide.hue + 40}))` }}
            >
              <p className="text-title-sm">{slide.title}</p>
              <p className="text-body-sm text-white/85">{slide.text}</p>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="flex items-center justify-between">
        <CarouselDots />
        <div className="flex gap-2">
          <CarouselPrevious />
          <CarouselNext />
        </div>
      </div>
    </Carousel>
  );
}
