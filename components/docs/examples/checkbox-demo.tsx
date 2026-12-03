import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { Label } from "@/registry/fenix-ui/ui/label";

export default function CheckboxDemo() {
  return (
    <div className="flex flex-col gap-3">
      <Label>
        <Checkbox defaultChecked />
        Email me the weekly digest
      </Label>
      <Label>
        <Checkbox indeterminate />
        Select all invoices
      </Label>
      <Label>
        <Checkbox disabled />
        Option unavailable
      </Label>
    </div>
  );
}
