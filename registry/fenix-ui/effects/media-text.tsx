import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type MediaTextProps = {
  text: string;
  children?: ReactNode;
  src?: string;
  fontWeight?: number;
  fontFamily?: string;
  className?: string;
};

function mask(text: string, fontWeight: number, fontFamily: string): string {
  const safe = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const width = Math.max(1, text.length) * 60;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} 100' preserveAspectRatio='xMidYMid meet'><text x='50%' y='54%' text-anchor='middle' dominant-baseline='middle' font-size='96' font-weight='${fontWeight}' letter-spacing='-3' font-family='${fontFamily}'>${safe}</text></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function MediaText({ text, children, src, fontWeight = 900, fontFamily = "ui-sans-serif, system-ui, sans-serif", className }: MediaTextProps) {
  const image = mask(text, fontWeight, fontFamily);
  return (
    <div data-slot="media-text" role="img" aria-label={text} className={cn("relative aspect-[3/1] w-full", className)}>
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ maskImage: image, WebkitMaskImage: image, maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}
      >
        {src ? <video src={src} autoPlay muted loop playsInline className="size-full object-cover" /> : children}
      </div>
    </div>
  );
}

export { MediaText };
