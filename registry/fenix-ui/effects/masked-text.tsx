import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type MaskedTextProps = {
  children: ReactNode;
  image?: string;
  video?: string;
  className?: string;
};

function MaskedText({ children, image, video, className }: MaskedTextProps) {
  if (video) {
    return (
      <span data-slot="masked-text" className={cn("relative inline-block overflow-hidden", className)}>
        <video src={video} autoPlay muted loop playsInline aria-hidden="true" className="absolute inset-0 size-full object-cover" />
        <span className="relative block bg-white text-black mix-blend-screen dark:bg-black dark:text-white dark:mix-blend-multiply">{children}</span>
      </span>
    );
  }
  return (
    <span
      data-slot="masked-text"
      className={cn("inline-block bg-cover bg-center bg-clip-text text-transparent [-webkit-background-clip:text]", className)}
      style={{ backgroundImage: image ?? "linear-gradient(135deg, var(--fenix-blue-9), var(--chart-4), var(--chart-3))" }}
    >
      {children}
    </span>
  );
}

export { MaskedText };
