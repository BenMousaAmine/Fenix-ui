import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type DemoBrand = {
  name: string;
  mark: ReactNode;
};

const demoBrands: ReadonlyArray<DemoBrand> = [
  { name: "Lumen", mark: <circle cx="12" cy="12" r="8" /> },
  { name: "Orbitly", mark: <path d="M12 3a9 9 0 1 0 0 18 5 5 0 0 1 0-10 4 4 0 0 0 0-8Z" /> },
  { name: "Quanta", mark: <path d="M4 4h7v7H4zM13 13h7v7h-7zM13 4h7v7h-7z" /> },
  { name: "Vela", mark: <path d="M12 3 21 20H3Z" /> },
  { name: "Nimbus", mark: <path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9Z" /> },
  { name: "Kairo", mark: <path d="M5 4h4v6l6-6h5l-8 8 8 8h-5l-6-6v6H5Z" /> },
  { name: "Fieldnote", mark: <path d="M5 3h14v4H9v3h8v4H9v7H5Z" /> },
  { name: "Halcyon", mark: <path d="M3 12c3-6 6-6 9 0s6 6 9 0v6c-3 6-6 6-9 0s-6-6-9 0Z" /> },
  { name: "Pellucid", mark: <path d="M12 2 22 12 12 22 2 12Z" /> },
  { name: "Tessera", mark: <path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3z" /> },
];

type DemoLogoProps = {
  brand: DemoBrand;
  className?: string;
};

function DemoLogo({ brand, className }: DemoLogoProps) {
  return (
    <span data-slot="demo-logo" className={cn("inline-flex items-center gap-2 text-title-sm font-semibold tracking-tight", className)}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-current">
        {brand.mark}
      </svg>
      {brand.name}
    </span>
  );
}

export { DemoLogo, demoBrands };
export type { DemoBrand };
