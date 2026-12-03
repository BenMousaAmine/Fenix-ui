import { RadioGroup, RadioGroupItem } from "@/registry/fenix-ui/ui/radio-group";

const options = [
  { value: "standard", label: "Standard", hint: "4 to 6 business days, free" },
  { value: "express", label: "Express", hint: "2 business days, $9" },
  { value: "overnight", label: "Overnight", hint: "Next morning, $24" },
];

export default function RadioGroupDescriptions() {
  return (
    <RadioGroup defaultValue="express" aria-label="Shipping" className="w-full max-w-xs gap-4">
      {options.map((option) => (
        <label key={option.value} className="flex items-start gap-3">
          <RadioGroupItem value={option.value} className="mt-0.5" />
          <span className="flex flex-col gap-0.5">
            <span className="text-body-sm font-medium">{option.label}</span>
            <span className="text-footnote text-muted-foreground">{option.hint}</span>
          </span>
        </label>
      ))}
    </RadioGroup>
  );
}
