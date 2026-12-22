"use client";

import { useId, useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { CircleAlert, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Alert, AlertActions, AlertDescription, AlertTitle } from "@/registry/fenix-ui/ui/alert";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Textarea } from "@/registry/fenix-ui/ui/textarea";
import { toast } from "@/registry/fenix-ui/ui/toast";

type ProfileValues = { name: string; username: string; email: string; website: string; bio: string };
type EditableField = Exclude<keyof ProfileValues, "email">;
type FieldErrors = Partial<Record<EditableField, string>>;
type SaveResult = { fieldErrors?: FieldErrors } | void;

const bioLimit = 160;
const fieldOrder: ReadonlyArray<EditableField> = ["name", "username", "website", "bio"];
const fieldLabels: Record<EditableField, string> = { name: "Full name", username: "Username", website: "Website", bio: "Bio" };

const sampleProfile: ProfileValues = {
  name: "Emma Carter",
  username: "emma",
  email: "emma@fenix.example",
  website: "https://emma.design",
  bio: "Product designer. I like forms that explain themselves.",
};

function validate(values: ProfileValues): FieldErrors {
  const errors: FieldErrors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!/^[a-z0-9-]{3,20}$/.test(values.username)) errors.username = "3 to 20 lowercase letters, numbers or dashes.";
  if (values.website && !/^https?:\/\/\S+\.\S{2,}$/.test(values.website)) errors.website = "Enter the full address, with https://";
  if (values.bio.length > bioLimit) errors.bio = `Remove ${values.bio.length - bioLimit} characters.`;
  return errors;
}

function sameValues(a: ProfileValues, b: ProfileValues) {
  return fieldOrder.every((key) => a[key] === b[key]);
}

function describedBy(...ids: ReadonlyArray<string | false | undefined>) {
  return ids.filter(Boolean).join(" ") || undefined;
}

function FieldMessage({ id, error, children }: { id: string; error?: string; children?: ReactNode }) {
  if (error) {
    return (
      <p id={`${id}-error`} className="flex items-start gap-1.5 text-footnote font-medium text-danger-text">
        <CircleAlert className="mt-px size-3.5 shrink-0" aria-hidden="true" />
        {error}
      </p>
    );
  }
  return children ? (
    <p id={`${id}-description`} className="text-footnote text-muted-foreground">
      {children}
    </p>
  ) : null;
}

type TextFieldProps = Pick<ComponentProps<"input">, "autoComplete" | "inputMode" | "placeholder" | "spellCheck"> & {
  id: string;
  label: string;
  value: string;
  error?: string;
  description: string;
  readOnly: boolean;
  onValueChange: (value: string) => void;
  onBlur: () => void;
};

function TextField({ id, label, value, error, description, readOnly, onValueChange, onBlur, ...inputProps }: TextFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-body-sm font-medium">
        {label}
      </label>
      <Input id={id} value={value} readOnly={readOnly} onChange={(event) => onValueChange(event.target.value)} onBlur={onBlur} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : `${id}-description`} {...inputProps} />
      <FieldMessage id={id} error={error}>
        {description}
      </FieldMessage>
    </div>
  );
}

function BioField({ id, value, error, readOnly, onValueChange, onBlur }: Omit<TextFieldProps, "label" | "description">) {
  const over = value.length > bioLimit;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-body-sm font-medium">
          Bio
        </label>
        <span id={`${id}-count`} className={cn("text-footnote tabular-nums", over ? "font-medium text-danger-text" : "text-muted-foreground")}>
          {value.length}/{bioLimit}
        </span>
      </div>
      <Textarea id={id} value={value} readOnly={readOnly} rows={3} onChange={(event) => onValueChange(event.target.value)} onBlur={onBlur} aria-invalid={error ? true : undefined} aria-describedby={describedBy(`${id}-count`, error && `${id}-error`)} />
      <FieldMessage id={id} error={error} />
    </div>
  );
}

function LockedEmail({ id, email }: { id: string; email: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-body-sm font-medium">
        Work email
      </label>
      <div className="relative">
        <Input id={id} value={email} readOnly aria-describedby={`${id}-description`} className="bg-muted pr-9 text-muted-foreground hover:border-input" />
        <Lock className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
      </div>
      <FieldMessage id={id}>Managed by your company&apos;s sign-in. Ask an admin to change it.</FieldMessage>
    </div>
  );
}

function ErrorSummary({ fields, onPick }: { fields: ReadonlyArray<EditableField>; onPick: (field: EditableField) => void }) {
  return (
    <Alert tone="danger">
      <AlertTitle>{fields.length === 1 ? "1 field needs a fix" : `${fields.length} fields need a fix`}</AlertTitle>
      <AlertDescription>
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {fields.map((field) => (
            <li key={field}>
              <button type="button" onClick={() => onPick(field)} className="rounded-sm underline underline-offset-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                {fieldLabels[field]}
              </button>
            </li>
          ))}
        </ul>
      </AlertDescription>
    </Alert>
  );
}

function SaveFailed({ retrying }: { retrying: boolean }) {
  return (
    <Alert tone="danger" appearance="outline">
      <AlertTitle>Your changes weren&apos;t saved</AlertTitle>
      <AlertDescription>The connection dropped before the server answered. Everything you typed is still here.</AlertDescription>
      <AlertActions>
        <Button type="submit" size="sm" variant="outline" loading={retrying}>
          Try again
        </Button>
      </AlertActions>
    </Alert>
  );
}

function SaveBar({ dirty, saving, failed, onDiscard }: { dirty: boolean; saving: boolean; failed: boolean; onDiscard: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
      <p className="flex items-center gap-2 text-body-sm text-muted-foreground" aria-live="polite">
        {dirty && !saving && <span className="size-2 rounded-full bg-fenix-amber-9" aria-hidden="true" />}
        {saving ? "Saving…" : dirty ? "Unsaved changes" : "All changes saved"}
      </p>
      <div className="flex gap-2">
        {dirty && !saving && (
          <Button type="button" variant="ghost" onClick={onDiscard}>
            Discard
          </Button>
        )}
        <Button type="submit" loading={saving && !failed} disabled={!dirty || saving}>
          Save changes
        </Button>
      </div>
    </div>
  );
}

type FormStatesProps = {
  defaultValues?: ProfileValues;
  onSave?: (values: ProfileValues) => Promise<SaveResult>;
  readOnly?: boolean;
  readOnlyReason?: string;
  className?: string;
};

function FormStates({ defaultValues = sampleProfile, onSave, readOnly = false, readOnlyReason = "Only workspace admins can change this profile.", className }: FormStatesProps) {
  const id = useId();
  const [saved, setSaved] = useState(defaultValues);
  const [values, setValues] = useState(defaultValues);
  const [touched, setTouched] = useState<Partial<Record<EditableField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [serverErrors, setServerErrors] = useState<FieldErrors>({});
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  const errors = validate(values);
  const dirty = !sameValues(values, saved);
  const errorOf = (field: EditableField) => serverErrors[field] ?? (submitted || touched[field] || field === "bio" ? errors[field] : undefined);
  const wrong = fieldOrder.filter((field) => errorOf(field));
  const fieldId = (field: keyof ProfileValues) => `${id}-${field}`;
  const focusField = (field: EditableField) => document.getElementById(fieldId(field))?.focus();

  const change = (field: EditableField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setServerErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const persist = async (next: ProfileValues) => {
    setSaving(true);
    try {
      const fieldErrors = (await onSave?.(next))?.fieldErrors ?? {};
      const first = fieldOrder.find((field) => fieldErrors[field]);
      if (first) {
        flushSync(() => {
          setServerErrors(fieldErrors);
          setSaving(false);
          setFailed(false);
        });
        focusField(first);
        return false;
      }
      setSaved(next);
      setSubmitted(false);
      setTouched({});
      setFailed(false);
      setSaving(false);
      return true;
    } catch {
      setFailed(true);
      setSaving(false);
      return false;
    }
  };

  const undoSave = async (previous: ProfileValues) => {
    setValues(previous);
    await persist(previous);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const invalid = fieldOrder.find((field) => errors[field] || serverErrors[field]);
    if (invalid) {
      flushSync(() => setSubmitted(true));
      focusField(invalid);
      return;
    }
    const previous = saved;
    if (await persist(values)) toast.success("Changes saved", { duration: 8000, action: { label: "Undo", onClick: () => undoSave(previous) } });
  };

  const discard = () => {
    const discarded = values;
    setValues(saved);
    setTouched({});
    setSubmitted(false);
    setServerErrors({});
    setFailed(false);
    toast("Changes discarded", { duration: 8000, action: { label: "Undo", onClick: () => setValues(discarded) } });
  };

  const fieldProps = (field: EditableField) => ({
    id: fieldId(field),
    value: values[field],
    error: errorOf(field),
    readOnly,
    onValueChange: (value: string) => change(field, value),
    onBlur: () => setTouched((current) => ({ ...current, [field]: true })),
  });

  return (
    <form data-slot="form-states" noValidate onSubmit={submit} aria-busy={saving || undefined} className={cn("flex w-full max-w-xl flex-col gap-5 rounded-3xl border border-border bg-card p-5 sm:p-6", className)}>
      <div className="flex flex-col gap-1">
        <h2 className="text-title-sm">Public profile</h2>
        <p className="text-body-sm text-muted-foreground">People in your workspace see this next to your comments.</p>
      </div>
      {readOnly && (
        <Alert tone="neutral" icon={<Lock />}>
          <AlertTitle>View only</AlertTitle>
          <AlertDescription>{readOnlyReason}</AlertDescription>
        </Alert>
      )}
      {submitted && wrong.length > 0 && <ErrorSummary fields={wrong} onPick={focusField} />}
      <fieldset disabled={saving} className="flex min-w-0 flex-col gap-5">
        <TextField {...fieldProps("name")} label="Full name" autoComplete="name" description="As your team knows you." />
        <TextField {...fieldProps("username")} label="Username" autoComplete="username" spellCheck={false} description={`Your page: fenix.app/${values.username || "username"}`} />
        <LockedEmail id={fieldId("email")} email={values.email} />
        <TextField {...fieldProps("website")} label="Website" autoComplete="url" inputMode="url" placeholder="https://" description="Optional." />
        <BioField {...fieldProps("bio")} />
      </fieldset>
      {failed && <SaveFailed retrying={saving} />}
      {!readOnly && <SaveBar dirty={dirty} saving={saving} failed={failed} onDiscard={discard} />}
    </form>
  );
}

export { FormStates };
export type { FormStatesProps, ProfileValues, SaveResult as FormStatesSaveResult };
