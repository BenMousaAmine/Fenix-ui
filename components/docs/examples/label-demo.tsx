import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Label } from "@/registry/fenix-ui/ui/label";

export default function LabelDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor="label-demo-name">Full name</Label>
        <Input id="label-demo-name" placeholder="Ada Lovelace" />
      </div>
      <Label>
        <Checkbox defaultChecked />
        Remember me on this device
      </Label>
    </div>
  );
}
