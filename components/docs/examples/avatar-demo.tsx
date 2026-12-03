import { Avatar, AvatarFallback, AvatarStatus } from "@/registry/fenix-ui/ui/avatar";

const people = [
  { name: "Ada Park", initials: "AP", status: "online" },
  { name: "Leo Brandt", initials: "LB", status: "away" },
  { name: "Mia Chen", initials: "MC", status: "busy" },
] as const;

export default function AvatarDemo() {
  return (
    <ul className="flex flex-col gap-3">
      {people.map((person) => (
        <li key={person.name} className="flex items-center gap-3">
          <Avatar size="lg" className="overflow-visible">
            <AvatarFallback className="rounded-full">{person.initials}</AvatarFallback>
            <AvatarStatus status={person.status} />
          </Avatar>
          <span className="flex flex-col">
            <span className="text-body-sm font-medium">{person.name}</span>
            <span className="text-caption capitalize text-muted-foreground">{person.status}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
