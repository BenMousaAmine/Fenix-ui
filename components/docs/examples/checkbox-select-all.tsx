"use client";

import { useState } from "react";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { Label } from "@/registry/fenix-ui/ui/label";

const documents = ["Invoices", "Receipts", "Contracts"];

export default function CheckboxSelectAll() {
  const [selected, setSelected] = useState<Array<string>>(["Invoices"]);
  const all = selected.length === documents.length;

  return (
    <div className="flex flex-col gap-3">
      <Label>
        <Checkbox checked={all} indeterminate={selected.length > 0 && !all} onCheckedChange={(checked) => setSelected(checked ? documents : [])} />
        All documents
      </Label>
      <div className="flex flex-col gap-3 pl-7">
        {documents.map((document) => (
          <Label key={document}>
            <Checkbox
              checked={selected.includes(document)}
              onCheckedChange={(checked) => setSelected((current) => (checked ? [...current, document] : current.filter((item) => item !== document)))}
            />
            {document}
          </Label>
        ))}
      </div>
    </div>
  );
}
