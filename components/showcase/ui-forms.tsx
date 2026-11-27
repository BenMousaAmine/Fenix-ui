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
  { value: "eur", label: "Euro · EUR" },
  { value: "usd", label: "Dollaro · USD" },
  { value: "gbp", label: "Sterlina · GBP" },
  { value: "chf", label: "Franco svizzero · CHF" },
];

export function UiForms() {
  const [budget, setBudget] = useState<number | readonly number[]>(40);

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="flex flex-col gap-6">
        <Field>
          <FieldLabel>Nome del workspace</FieldLabel>
          <Input placeholder="Fenix Studio" />
          <FieldDescription>Lo vedono tutti i membri del team.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input type="email" required placeholder="nome@azienda.it" defaultValue="nome@" />
          <FieldError match="typeMismatch">Inserisci un indirizzo email completo.</FieldError>
          <FieldDescription>Scrivi un indirizzo incompleto ed esci dal campo per vedere l&apos;errore.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel>Note</FieldLabel>
          <Textarea placeholder="Il campo si allunga mentre scrivi." />
        </Field>
        <Field>
          <FieldLabel>Valuta</FieldLabel>
          <Select items={currencies} defaultValue="eur">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Valute</SelectLabel>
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
            Ricevi il riepilogo settimanale
          </Label>
          <Label>
            <Checkbox indeterminate />
            Seleziona tutte le fatture
          </Label>
          <Label>
            <Checkbox disabled />
            Opzione non disponibile
          </Label>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-mono text-caption text-muted-foreground">radio group</span>
          <RadioGroup defaultValue="mensile" aria-label="Fatturazione">
            <Label>
              <RadioGroupItem value="mensile" />
              Fatturazione mensile
            </Label>
            <Label>
              <RadioGroupItem value="annuale" />
              Fatturazione annuale, 2 mesi gratis
            </Label>
          </RadioGroup>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-mono text-caption text-muted-foreground">switch</span>
          <Label>
            <Switch defaultChecked />
            Notifiche push
          </Label>
          <Label>
            <Switch size="sm" />
            Modalità compatta
          </Label>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-mono text-caption text-muted-foreground">slider</span>
          <div className="flex items-center justify-between text-body-sm">
            <span>Budget mensile</span>
            <span className="font-mono tabular-nums text-muted-foreground">
              € {(Array.isArray(budget) ? budget[0] : budget) ?? 0}k
            </span>
          </div>
          <Slider value={budget} onValueChange={(next) => setBudget(next)} aria-label="Budget mensile" />
          <span className="mt-2 text-body-sm">Fascia di prezzo</span>
          <Slider defaultValue={[20, 70]} aria-label="Fascia di prezzo" />
        </div>
      </div>
    </div>
  );
}
