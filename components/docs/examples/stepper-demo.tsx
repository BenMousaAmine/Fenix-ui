"use client";

import { useState } from "react";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Stepper } from "@/registry/fenix-ui/ui/stepper";

const steps = [
  { title: "Account", description: "Your details" },
  { title: "Plan", description: "Pick a tier" },
  { title: "Payment", description: "Card or bank" },
  { title: "Done", description: "Start using it" },
];

export default function StepperDemo() {
  const [current, setCurrent] = useState(1);
  const last = current >= steps.length - 1;
  return (
    <div className="flex w-full max-w-xl flex-col gap-6">
      <Stepper steps={steps} current={current} onStepClick={setCurrent} />
      <div className="flex justify-between">
        <Button variant="outline" disabled={current === 0} onClick={() => setCurrent((step) => step - 1)}>
          Back
        </Button>
        <Button onClick={() => setCurrent((step) => (last ? 0 : step + 1))}>{last ? "Start over" : "Next"}</Button>
      </div>
    </div>
  );
}
