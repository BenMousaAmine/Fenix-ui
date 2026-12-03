import { Alert, AlertDescription, AlertTitle } from "@/registry/fenix-ui/ui/alert";

export default function AlertAppearances() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Alert tone="neutral" appearance="outline">
        <AlertTitle>Scheduled maintenance</AlertTitle>
        <AlertDescription>Sunday from 2 to 3 AM UTC.</AlertDescription>
      </Alert>
      <Alert tone="success" appearance="outline">
        <AlertTitle>Domain verified</AlertTitle>
      </Alert>
      <Alert tone="info" appearance="solid">
        <AlertTitle>You are offline</AlertTitle>
        <AlertDescription>Changes are saved on this device.</AlertDescription>
      </Alert>
      <Alert tone="danger" appearance="solid" icon={false}>
        <AlertTitle>Account suspended</AlertTitle>
      </Alert>
    </div>
  );
}
