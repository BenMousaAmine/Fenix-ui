import { Input } from "@/registry/fenix-ui/ui/input";

export default function InputSizes() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Input size="sm" placeholder="Small" aria-label="Small" />
      <Input placeholder="Medium" aria-label="Medium" />
      <Input size="lg" placeholder="Large" aria-label="Large" />
      <Input placeholder="Disabled" aria-label="Disabled" disabled />
    </div>
  );
}
