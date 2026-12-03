import { Field, FieldLabel } from "@/registry/fenix-ui/ui/field";
import { NumberInput } from "@/registry/fenix-ui/ui/number-input";

export default function NumberInputFormat() {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      <Field className="w-auto">
        <FieldLabel>Price</FieldLabel>
        <NumberInput defaultValue={49} min={0} step={5} format={{ style: "currency", currency: "USD" }} className="w-44" />
      </Field>
      <Field className="w-auto">
        <FieldLabel>Discount</FieldLabel>
        <NumberInput defaultValue={0.15} min={0} max={1} step={0.05} format={{ style: "percent" }} />
      </Field>
    </div>
  );
}
