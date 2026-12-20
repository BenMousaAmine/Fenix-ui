"use client";

import { useState } from "react";
import { CalendarDays, CreditCard, UserPlus } from "lucide-react";
import { Calendar } from "@/registry/fenix-ui/ui/calendar";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/registry/fenix-ui/ui/command";
import { FileTree, type FileTreeNode } from "@/registry/fenix-ui/ui/file-tree";
import { NumberInput } from "@/registry/fenix-ui/ui/number-input";
import { OtpInput } from "@/registry/fenix-ui/ui/otp-input";
import { Rating } from "@/registry/fenix-ui/ui/rating";
import { Slider } from "@/registry/fenix-ui/ui/slider";
import { Stepper } from "@/registry/fenix-ui/ui/stepper";
import { siteToast } from "@/components/showcase/site-toast";

const startDate = new Date(2026, 11, 18);

const files: ReadonlyArray<FileTreeNode> = [
  { id: "app", name: "app", children: [{ id: "layout", name: "layout.tsx" }, { id: "page", name: "page.tsx" }, { id: "globals", name: "globals.css" }] },
  { id: "components", name: "components", children: [{ id: "ui", name: "ui", children: [{ id: "button", name: "button.tsx" }] }] },
];

const steps = [{ title: "Cart" }, { title: "Address" }, { title: "Payment" }];

function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(startDate);
  return <Calendar mode="single" selected={date} onSelect={setDate} defaultMonth={startDate} />;
}

function CommandDemo() {
  return (
    <Command className="w-full max-w-sm rounded-xl border border-border bg-popover shadow-lg">
      <CommandInput placeholder="Type a command" />
      <CommandList>
        <CommandEmpty>No command with that name.</CommandEmpty>
        <CommandGroup heading="Today">
          <CommandItem onSelect={() => siteToast.show("New booking chosen")}>
            <CalendarDays aria-hidden="true" />
            New booking
            <CommandShortcut>B</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => siteToast.show("Add customer chosen")}>
            <UserPlus aria-hidden="true" />
            Add customer
            <CommandShortcut>C</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => siteToast.show("Take payment chosen")}>
            <CreditCard aria-hidden="true" />
            Take payment
            <CommandShortcut>P</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

function StepperDemo() {
  const [step, setStep] = useState(1);
  return (
    <div className="w-full max-w-md">
      <Stepper steps={steps} current={step} onStepClick={setStep} />
    </div>
  );
}

function FileTreeDemo() {
  const [selected, setSelected] = useState("page");
  return (
    <div className="w-full max-w-xs">
      <FileTree items={files} defaultExpanded={["app"]} selected={selected} onSelect={(node) => setSelected(node.id)} label="Project files" />
    </div>
  );
}

function SliderDemo() {
  return (
    <div className="w-full max-w-sm">
      <Slider defaultValue={[20, 65]} aria-label="Price range" />
    </div>
  );
}

const pieceDemos = [
  { name: "calendar", label: "Calendar", component: CalendarDemo, code: `<Calendar\n  mode="single"\n  selected={date}\n  onSelect={setDate}\n/>` },
  { name: "command", label: "Command", component: CommandDemo, code: `<Command>\n  <CommandInput placeholder="Type a command" />\n  <CommandList>\n    <CommandItem>New booking</CommandItem>\n  </CommandList>\n</Command>` },
  { name: "otp-input", label: "OTP input", component: () => <OtpInput aria-label="Code from your phone" />, code: `<OtpInput\n  length={6}\n  aria-label="Code from your phone"\n/>` },
  { name: "stepper", label: "Stepper", component: StepperDemo, code: `<Stepper\n  steps={steps}\n  current={step}\n  onStepClick={setStep}\n/>` },
  { name: "file-tree", label: "File tree", component: FileTreeDemo, code: `<FileTree\n  items={files}\n  defaultExpanded={["app"]}\n  selected={selected}\n  onSelect={(node) => setSelected(node.id)}\n/>` },
  { name: "slider", label: "Slider", component: SliderDemo, code: `<Slider\n  defaultValue={[20, 65]}\n  aria-label="Price range"\n/>` },
  { name: "rating", label: "Rating", component: () => <Rating defaultValue={3.5} allowHalf size="lg" label="Your rating" />, code: `<Rating\n  defaultValue={3.5}\n  allowHalf\n  label="Your rating"\n/>` },
  { name: "number-input", label: "Number input", component: () => <NumberInput defaultValue={2} min={1} max={9} aria-label="Guests" />, code: `<NumberInput\n  defaultValue={2}\n  min={1}\n  max={9}\n  aria-label="Guests"\n/>` },
];

export { pieceDemos };
