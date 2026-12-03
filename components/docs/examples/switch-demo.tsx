import { Label } from "@/registry/fenix-ui/ui/label";
import { Switch } from "@/registry/fenix-ui/ui/switch";

export default function SwitchDemo() {
  return (
    <div className="flex flex-col gap-4">
      <Label>
        <Switch defaultChecked />
        Automatic updates
      </Label>
      <Label>
        <Switch />
        Low power mode
      </Label>
    </div>
  );
}
