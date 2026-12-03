import { Bell, Mail, MessageSquare } from "lucide-react";
import { CheckboxCard } from "@/registry/fenix-ui/ui/choice-card";

export default function ChoiceCardCheckbox() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <CheckboxCard defaultChecked icon={<Mail />} label="Email" description="A summary every morning." />
      <CheckboxCard icon={<Bell />} label="Push notifications" description="Only for mentions and replies." />
      <CheckboxCard disabled icon={<MessageSquare />} label="Text messages" description="Available on the Team plan." />
    </div>
  );
}
