import { RadioCard, RadioCardGroup } from "@/registry/fenix-ui/ui/choice-card";

export default function ChoiceCardDemo() {
  return (
    <RadioCardGroup defaultValue="pro" aria-label="Plan" className="w-full max-w-md">
      <RadioCard value="starter" label="Starter" description="For one person and a few projects." aside="$0" />
      <RadioCard value="pro" label="Pro" description="Unlimited projects and version history." aside="$12" />
      <RadioCard value="team" label="Team" description="Shared workspaces, roles and single sign-on." aside="$32" />
    </RadioCardGroup>
  );
}
