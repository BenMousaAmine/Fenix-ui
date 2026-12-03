import { Stepper } from "@/registry/fenix-ui/ui/stepper";

const steps = [
  { title: "Order placed", description: "November 28" },
  { title: "Packed", description: "November 29" },
  { title: "Payment check", description: "The card was declined" },
  { title: "Shipped" },
];

export default function StepperVertical() {
  return <Stepper steps={steps} current={2} status="error" orientation="vertical" label="Order progress" />;
}
