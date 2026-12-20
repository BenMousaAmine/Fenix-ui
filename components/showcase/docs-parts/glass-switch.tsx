"use client";

import { useLook } from "@/components/showcase/look/look-provider";
import { Button } from "@/registry/fenix-ui/ui/button";

export function GlassSwitch() {
  const { glass, setGlass } = useLook();
  return (
    <Button className="w-fit" onClick={() => setGlass(!glass)}>
      {glass ? "Turn glass off" : "Turn glass on for this site"}
    </Button>
  );
}
