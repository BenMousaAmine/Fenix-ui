import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/registry/fenix-ui/ui/carousel";

export default function CarouselMultiple() {
  return (
    <Carousel label="Products" className="w-full max-w-lg">
      <CarouselContent>
        {Array.from({ length: 8 }, (_, index) => (
          <CarouselItem key={index} className="basis-[46%] sm:basis-1/3">
            <div className="flex aspect-square flex-col justify-between rounded-2xl border border-border bg-card p-4">
              <span className="size-10 rounded-xl" style={{ background: `oklch(0.75 0.14 ${index * 45})` }} />
              <span className="text-body-sm font-medium">Product {index + 1}</span>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="flex justify-end gap-2">
        <CarouselPrevious />
        <CarouselNext />
      </div>
    </Carousel>
  );
}
