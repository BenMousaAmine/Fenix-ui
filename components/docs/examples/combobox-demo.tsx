"use client";

import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/registry/fenix-ui/ui/combobox";

const cities = ["Amsterdam", "Barcelona", "Berlin", "Lisbon", "London", "Milan", "New York", "Paris", "San Francisco", "Tokyo"];

export default function ComboboxDemo() {
  return (
    <Combobox items={cities}>
      <ComboboxInput placeholder="Search a city" aria-label="City" showClear />
      <ComboboxContent>
        <ComboboxEmpty>No city found.</ComboboxEmpty>
        <ComboboxList>
          {(city: string) => (
            <ComboboxItem key={city} value={city}>
              {city}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
