import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";

const currencies = [
  { value: "usd", label: "US dollar" },
  { value: "eur", label: "Euro" },
  { value: "gbp", label: "British pound" },
  { value: "jpy", label: "Japanese yen" },
];

export default function SelectDemo() {
  return (
    <Select items={currencies} defaultValue="usd">
      <SelectTrigger className="w-56" aria-label="Currency">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {currencies.map((currency) => (
          <SelectItem key={currency.value} value={currency.value}>
            {currency.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
