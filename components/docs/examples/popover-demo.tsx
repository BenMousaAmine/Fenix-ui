"use client";

import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/registry/fenix-ui/ui/popover";

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Share</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Share the link</PopoverTitle>
          <PopoverDescription>Anyone with the link can view the project.</PopoverDescription>
        </PopoverHeader>
        <Input readOnly aria-label="Project link" value="fenix.app/p/fall-launch" />
      </PopoverContent>
    </Popover>
  );
}
