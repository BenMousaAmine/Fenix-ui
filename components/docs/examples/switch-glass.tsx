import { Switch } from "@/registry/fenix-ui/ui/switch";

export default function SwitchGlass() {
  return (
    <div className="flex items-center gap-6">
      <Switch material="glass" defaultChecked aria-label="Wi-Fi" />
      <Switch material="glass" aria-label="Bluetooth" />
    </div>
  );
}
