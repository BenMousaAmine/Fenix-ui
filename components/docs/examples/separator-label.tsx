import { Button } from "@/registry/fenix-ui/ui/button";
import { Separator } from "@/registry/fenix-ui/ui/separator";

export default function SeparatorLabel() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Button variant="outline">Continue with Google</Button>
      <Separator label="or" />
      <Button>Continue with email</Button>
    </div>
  );
}
