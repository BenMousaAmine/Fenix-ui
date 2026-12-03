import { Input } from "@/registry/fenix-ui/ui/input";

export default function InputAppearances() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Input placeholder="Default" aria-label="Default" />
      <Input appearance="filled" placeholder="Filled" aria-label="Filled" />
      <Input appearance="glass" placeholder="Glass" aria-label="Glass" />
    </div>
  );
}
