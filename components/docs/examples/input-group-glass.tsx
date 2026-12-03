import { Search } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/fenix-ui/ui/input-group";

export default function InputGroupGlass() {
  return (
    <InputGroup appearance="glass" size="lg" className="max-w-sm">
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupInput placeholder="Search photos" aria-label="Search photos" />
    </InputGroup>
  );
}
