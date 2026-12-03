"use client";

import { Button } from "@/registry/fenix-ui/ui/button";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/registry/fenix-ui/ui/drawer";

const statuses = ["Paid", "Pending", "Refunded", "Failed"];

export default function DrawerSide() {
  return (
    <Drawer swipeDirection="right">
      <DrawerTrigger render={<Button variant="outline" />}>Filters</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerDescription>Drag right to close.</DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-col gap-3 p-5">
          {statuses.map((status) => (
            <label key={status} className="flex items-center gap-2.5 text-body-sm">
              <Checkbox defaultChecked={status !== "Failed"} />
              {status}
            </label>
          ))}
        </div>
        <DrawerFooter>
          <DrawerClose render={<Button />}>Apply</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
