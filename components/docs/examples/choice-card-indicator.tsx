import { CreditCard, Landmark } from "lucide-react";
import { RadioCard, RadioCardGroup } from "@/registry/fenix-ui/ui/choice-card";

export default function ChoiceCardIndicator() {
  return (
    <RadioCardGroup defaultValue="card" aria-label="Payment method" className="w-full max-w-md sm:grid-cols-2">
      <RadioCard value="card" indicator="start" label="Card" description="Visa, Mastercard, Amex" />
      <RadioCard value="bank" indicator="none" icon={<Landmark />} label="Bank transfer" description="2 to 3 days" />
      <RadioCard value="wallet" indicator="start" label="Wallet" description="Apple Pay, Google Pay" />
      <RadioCard value="invoice" indicator="none" icon={<CreditCard />} label="Invoice" description="Pay within 30 days" />
    </RadioCardGroup>
  );
}
