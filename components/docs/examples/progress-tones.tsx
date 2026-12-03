import { Progress, ProgressLabel } from "@/registry/fenix-ui/ui/progress";

const rows = [
  { label: "Storage", value: 42, tone: "primary", size: "sm" },
  { label: "Goal", value: 88, tone: "success", size: "md" },
  { label: "Quota", value: 71, tone: "warning", size: "md" },
  { label: "Errors", value: 93, tone: "danger", size: "lg" },
] as const;

export default function ProgressTones() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      {rows.map((row) => (
        <Progress key={row.label} value={row.value} tone={row.tone} size={row.size}>
          <ProgressLabel>{row.label}</ProgressLabel>
        </Progress>
      ))}
      <Progress value={null}>
        <ProgressLabel>Preparing the export</ProgressLabel>
      </Progress>
    </div>
  );
}
