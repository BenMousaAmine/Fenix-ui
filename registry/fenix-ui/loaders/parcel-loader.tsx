import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { LoaderFrame, type LoaderProps } from "@/registry/fenix-ui/loaders/loader-frame";

function Flap({ side }: { side: "left" | "right" }) {
  const left = side === "left";
  return (
    <span
      className={cn("absolute top-[38%] h-[4.5%] w-[24%] rounded-full bg-fenix-amber-8 animate-[fenix-loader-flap_2.8s_infinite]", left ? "left-[26%] origin-left" : "right-[26%] origin-right")}
      style={{ "--fenix-loader-open": left ? "-128deg" : "128deg" } as CSSProperties}
    />
  );
}

function Label() {
  return (
    <span className="absolute bottom-[12%] right-[10%] flex h-[38%] w-[36%] flex-col justify-center gap-[12%] rounded-[1cqw] bg-fenix-white px-[6%] shadow-xs animate-[fenix-loader-stamp_2.8s_infinite]">
      <span className="h-[12%] w-full rounded-full bg-fenix-black/70" />
      <span className="h-[12%] w-2/3 rounded-full bg-fenix-black/35" />
      <span className="h-[12%] w-5/6 rounded-full bg-fenix-black/35" />
    </span>
  );
}

function ParcelLoader({ label = "Packing your order", className }: LoaderProps) {
  return (
    <LoaderFrame name="parcel" label={label} className={className}>
      <div className="absolute inset-0 animate-[fenix-loader-parcel_2.8s_infinite]">
        <span className="absolute left-[41%] top-[42%] h-[26%] w-[18%] rounded-[2cqw] bg-primary animate-[fenix-loader-drop_2.8s_infinite]" />
        <span className="absolute bottom-[8%] left-[26%] right-[26%] top-[40%] overflow-hidden rounded-b-[2.5cqw] rounded-t-[0.5cqw] bg-fenix-amber-7">
          <span className="absolute left-[44%] top-0 h-[34%] w-[12%] origin-top bg-fenix-amber-11/45 animate-[fenix-loader-tape_2.8s_infinite]" />
          <Label />
        </span>
        <Flap side="left" />
        <Flap side="right" />
      </div>
      <span className="absolute inset-x-[10%] bottom-[7%] h-px bg-border" />
    </LoaderFrame>
  );
}

export { ParcelLoader };
