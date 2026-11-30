"use client";

import { useState } from "react";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/registry/fenix-ui/ui/field";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Label } from "@/registry/fenix-ui/ui/label";
import { RadioGroup, RadioGroupItem } from "@/registry/fenix-ui/ui/radio-group";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { Slider } from "@/registry/fenix-ui/ui/slider";
import { Switch } from "@/registry/fenix-ui/ui/switch";
import { Textarea } from "@/registry/fenix-ui/ui/textarea";

const currencies = [
  { value: "usd", label: "US dollar · USD" },
  { value: "eur", label: "Euro · EUR" },
  { value: "gbp", label: "British pound · GBP" },
  { value: "chf", label: "Swiss franc · CHF" },
];

export function UiForms() {
  const [budget, setBudget] = useState<number | readonly number[]>(40);

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="flex flex-col gap-6">
        <Field>
          <FieldLabel>Workspace name</FieldLabel>
          <Input placeholder="Fenix Studio" />
          <FieldDescription>Every team member can see it.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input type="email" required placeholder="name@company.com" defaultValue="name@" />
          <FieldError match="typeMismatch">Enter a complete email address.</FieldError>
          <FieldDescription>Type an incomplete address and leave the field to see the error.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel>Notes</FieldLabel>
          <Textarea placeholder="The field grows as you type." />
        </Field>
        <Field>
          <FieldLabel>Currency</FieldLabel>
          <Select items={currencies} defaultValue="usd">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Currencies</SelectLabel>
                {currencies.map((currency) => (
                  <SelectItem key={currency.value} value={currency.value}>
                    {currency.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
      </div>

      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-caption text-muted-foreground">checkbox</span>
          <Label>
            <Checkbox defaultChecked />
            Get the weekly digest
          </Label>
          <Label>
            <Checkbox indeterminate />
            Select all invoices
          </Label>
          <Label>
            <Checkbox disabled />
            Option unavailable
          </Label>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-mono text-caption text-muted-foreground">radio group</span>
          <RadioGroup defaultValue="monthly" aria-label="Billing">
            <Label>
              <RadioGroupItem value="monthly" />
              Monthly billing
            </Label>
            <Label>
              <RadioGroupItem value="yearly" />
              Yearly billing, 2 months free
            </Label>
          </RadioGroup>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-mono text-caption text-muted-foreground">switch</span>
          <Label>
            <Switch defaultChecked />
            Push notifications
          </Label>
          <Label>
            <Switch size="sm" />
            Compact mode
          </Label>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-mono text-caption text-muted-foreground">slider</span>
          <div className="flex items-center justify-between text-body-sm">
            <span>Monthly budget</span>
            <span className="font-mono tabular-nums text-muted-foreground">
              ${(Array.isArray(budget) ? budget[0] : budget) ?? 0}k
            </span>
          </div>
          <Slider value={budget} onValueChange={(next) => setBudget(next)} aria-label="Monthly budget" />
          <span className="mt-2 text-body-sm">Price range</span>
          <Slider defaultValue={[20, 70]} aria-label="Price range" />
        </div>
      </div>
    </div>
  );
}
