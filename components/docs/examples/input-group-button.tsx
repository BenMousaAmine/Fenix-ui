"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/registry/fenix-ui/ui/input-group";

export default function InputGroupWithButton() {
  const [visible, setVisible] = useState(false);

  return (
    <InputGroup className="max-w-sm">
      <InputGroupAddon>
        <Lock />
      </InputGroupAddon>
      <InputGroupInput type={visible ? "text" : "password"} defaultValue="northern-lights" aria-label="Password" />
      <InputGroupAddon align="end">
        <InputGroupButton aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible((value) => !value)}>
          {visible ? <EyeOff /> : <Eye />}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
