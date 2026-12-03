import { Slider } from "@/registry/fenix-ui/ui/slider";

export default function SliderDemo() {
  return (
    <div className="w-full max-w-xs">
      <Slider defaultValue={40} aria-label="Volume" />
    </div>
  );
}
