import { toast } from "@/registry/fenix-ui/ui/toast";

export function demoAction(label: string) {
  return () => {
    toast(label, { description: "Example action. In your app, pass your own handler." });
  };
}
