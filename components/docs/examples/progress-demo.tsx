import { Progress, ProgressLabel, ProgressValue } from "@/registry/fenix-ui/ui/progress";

export default function ProgressDemo() {
  return (
    <Progress value={64} className="max-w-sm">
      <ProgressLabel>Uploading photos</ProgressLabel>
      <ProgressValue />
    </Progress>
  );
}
