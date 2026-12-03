import { Fragment } from "react";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";

const zones = [
  { region: "Europe", items: [{ value: "rome", label: "Rome" }, { value: "london", label: "London" }, { value: "berlin", label: "Berlin" }] },
  { region: "America", items: [{ value: "new-york", label: "New York" }, { value: "chicago", label: "Chicago" }, { value: "los-angeles", label: "Los Angeles" }] },
];

const items = zones.flatMap((zone) => zone.items);

export default function SelectGroups() {
  return (
    <Select items={items} defaultValue="rome">
      <SelectTrigger size="sm" className="w-56" aria-label="Time zone">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {zones.map((zone, index) => (
          <Fragment key={zone.region}>
            {index > 0 && <SelectSeparator />}
            <SelectGroup>
              <SelectLabel>{zone.region}</SelectLabel>
              {zone.items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </Fragment>
        ))}
      </SelectContent>
    </Select>
  );
}
