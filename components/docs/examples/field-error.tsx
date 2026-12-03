import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/fenix-ui/ui/field";
import { Input } from "@/registry/fenix-ui/ui/input";

export default function FieldWithError() {
  return (
    <Field validationMode="onBlur" className="max-w-xs">
      <FieldLabel>Email</FieldLabel>
      <Input type="email" required defaultValue="name@" />
      <FieldError match="typeMismatch">Enter a complete email address.</FieldError>
      <FieldError match="valueMissing">Enter your email address.</FieldError>
      <FieldDescription>Click in the field, then leave it to see the error.</FieldDescription>
    </Field>
  );
}
