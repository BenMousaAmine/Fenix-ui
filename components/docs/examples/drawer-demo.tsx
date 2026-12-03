"use client";

import { Button } from "@/registry/fenix-ui/ui/button";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/registry/fenix-ui/ui/drawer";
import { Field, FieldLabel } from "@/registry/fenix-ui/ui/field";
import { Input } from "@/registry/fenix-ui/ui/input";

export default function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>Send money</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Send money</DrawerTitle>
          <DrawerDescription>Drag down to close, or tap outside.</DrawerDescription>
        </DrawerHeader>
        <div className="p-5">
          <Field>
            <FieldLabel>Amount</FieldLabel>
            <Input inputMode="decimal" defaultValue="120.00" />
          </Field>
        </div>
        <DrawerFooter>
          <DrawerClose render={<Button size="lg" />}>Continue</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
