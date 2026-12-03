import { Label } from "@/registry/fenix-ui/ui/label";
import { RadioGroup, RadioGroupItem } from "@/registry/fenix-ui/ui/radio-group";

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="monthly" aria-label="Billing">
      <Label>
        <RadioGroupItem value="monthly" />
        Monthly billing
      </Label>
      <Label>
        <RadioGroupItem value="yearly" />
        Yearly billing, 2 months free
      </Label>
      <Label>
        <RadioGroupItem value="custom" disabled />
        Custom contract
      </Label>
    </RadioGroup>
  );
}
