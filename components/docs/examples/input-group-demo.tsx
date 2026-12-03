import { Search } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/fenix-ui/ui/input-group";

export default function InputGroupDemo() {
  return (
    <InputGroup className="max-w-sm">
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupInput placeholder="Search projects" aria-label="Search projects" />
      <InputGroupAddon align="end">
        <span className="font-mono text-caption">⌘K</span>
      </InputGroupAddon>
    </InputGroup>
  );
}
