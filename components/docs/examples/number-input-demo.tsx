import { Field, FieldLabel } from "@/registry/fenix-ui/ui/field";
import { NumberInput } from "@/registry/fenix-ui/ui/number-input";

export default function NumberInputDemo() {
  return (
    <Field className="w-auto">
      <FieldLabel>Seats</FieldLabel>
      <NumberInput defaultValue={5} min={1} max={50} />
    </Field>
  );
}
