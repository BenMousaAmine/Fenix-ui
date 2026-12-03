import { Field, FieldDescription, FieldLabel } from "@/registry/fenix-ui/ui/field";
import { Input } from "@/registry/fenix-ui/ui/input";

export default function FieldDemo() {
  return (
    <Field className="max-w-xs">
      <FieldLabel>Workspace name</FieldLabel>
      <Input placeholder="Fenix Studio" />
      <FieldDescription>Every team member can see it.</FieldDescription>
    </Field>
  );
}
