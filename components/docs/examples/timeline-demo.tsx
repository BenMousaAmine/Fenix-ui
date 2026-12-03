import { CircleCheck, CreditCard, Package, Truck } from "lucide-react";
import { Timeline, TimelineItem } from "@/registry/fenix-ui/ui/timeline";

export default function TimelineDemo() {
  return (
    <Timeline className="w-full max-w-sm">
      <TimelineItem title="Delivered" time="Today, 10:24" icon={<CircleCheck />} tone="success">
        Left at the front door.
      </TimelineItem>
      <TimelineItem title="Out for delivery" time="Today, 7:02" icon={<Truck />} tone="primary" />
      <TimelineItem title="Packed" time="Yesterday" icon={<Package />}>
        2 items in one box.
      </TimelineItem>
      <TimelineItem title="Payment confirmed" time="Nov 28" icon={<CreditCard />} />
    </Timeline>
  );
}
