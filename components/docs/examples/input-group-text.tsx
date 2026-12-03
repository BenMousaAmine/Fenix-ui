import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/fenix-ui/ui/input-group";

export default function InputGroupText() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <InputGroup>
        <InputGroupAddon variant="text">https://</InputGroupAddon>
        <InputGroupInput placeholder="your-studio" aria-label="Website" />
        <InputGroupAddon align="end" variant="text">
          .com
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon variant="text">$</InputGroupAddon>
        <InputGroupInput inputMode="decimal" defaultValue="49.00" aria-label="Price" />
        <InputGroupAddon align="end" variant="text">
          USD
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
