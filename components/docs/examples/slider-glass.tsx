import { Slider } from "@/registry/fenix-ui/ui/slider";

export default function SliderGlass() {
  return (
    <div className="w-full max-w-xs">
      <Slider material="glass" defaultValue={65} aria-label="Brightness" />
    </div>
  );
}
