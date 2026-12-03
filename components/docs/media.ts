import CarouselDemo from "@/components/docs/examples/carousel-demo";
import CarouselMultiple from "@/components/docs/examples/carousel-multiple";
import FileUploadDemo from "@/components/docs/examples/file-upload-demo";
import FileUploadSingle from "@/components/docs/examples/file-upload-single";
import type { ComponentDoc } from "@/components/docs/types";

export const mediaDocs: Record<string, ComponentDoc> = {
  carousel: {
    usage: `import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

<Carousel label="What's new">
  <CarouselContent>
    <CarouselItem>…</CarouselItem>
    <CarouselItem>…</CarouselItem>
  </CarouselContent>
  <CarouselDots />
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`,
    examples: [
      { id: "default", title: "Autoplay and loop", description: "It snaps as it scrolls, pauses on hover and focus, and stops with reduced motion. The arrow keys move it once it has focus.", file: "carousel-demo", component: CarouselDemo },
      { id: "multiple", title: "Several at once", description: "Set the basis of each item to show more than one.", file: "carousel-multiple", component: CarouselMultiple },
    ],
    parts: [
      {
        name: "Carousel",
        props: [
          { name: "autoplay", type: "number", description: "Milliseconds between slides. Off when not set." },
          { name: "loop", type: "boolean", default: "false", description: "Goes back to the first slide after the last one." },
          { name: "label", type: "string", default: `"Carousel"`, description: "Accessible name of the carousel." },
        ],
        rest: { label: "the <section> element" },
      },
      { name: "CarouselItem", description: "One slide. It takes the full width unless you set a basis.", props: [], rest: { label: "the <div> element" } },
      { name: "CarouselPrevious", props: [], rest: { label: "Button", href: "/components/actions/button" } },
      {
        name: "useCarousel",
        description: "Reads the carousel state from a part inside Carousel, to build your own controls.",
        props: [
          { name: "index", type: "number", description: "The slide in view." },
          { name: "count", type: "number", description: "How many slides there are." },
          { name: "canPrevious", type: "boolean", description: "Whether it can move back." },
          { name: "canNext", type: "boolean", description: "Whether it can move forward." },
          { name: "scrollTo", type: "(index: number) => void", description: "Goes to a slide." },
        ],
      },
    ],
  },
  "file-upload": {
    usage: `import { FileUpload } from "@/components/ui/file-upload";

<FileUpload accept={["image/*", ".pdf"]} maxSize={5 * 1024 * 1024} upload={uploadToServer} />`,
    examples: [
      { id: "default", title: "Drop zone", description: "Drop files or browse. Each one is checked for type and size, with a preview for images and a progress bar.", file: "file-upload-demo", component: FileUploadDemo },
      { id: "single", title: "One file", file: "file-upload-single", component: FileUploadSingle },
    ],
    parts: [
      {
        name: "FileUpload",
        props: [
          { name: "upload", type: "(file: File, onProgress: (progress: number) => void) => Promise<void>", default: "a simulated upload", description: "Sends one file and reports progress from 0 to 100. Reject the promise to show an error with a retry button." },
          { name: "accept", type: "ReadonlyArray<string>", default: "[]", description: "Allowed types, such as image/* or .pdf. Empty allows everything." },
          { name: "maxSize", type: "number", description: "Largest file in bytes." },
          { name: "multiple", type: "boolean", default: "true", description: "With false, a new file replaces the old one." },
          { name: "maxFiles", type: "number", description: "How many files the list can hold." },
          { name: "onChange", type: "(items: Array<UploadItem>) => void", description: "Called with every file and its status." },
          { name: "label", type: "string", default: `"Drag files here"`, description: "Text in the drop zone." },
          { name: "hint", type: "ReactNode", default: "the rules", description: "Small text under the label. Without it the type, size and count rules show." },
        ],
      },
    ],
  },
};
