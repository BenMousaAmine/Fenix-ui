import { Alert, AlertDescription, AlertTitle } from "@/registry/fenix-ui/ui/alert";

const alerts = [
  { tone: "info", title: "New version", text: "Version 2.4 adds dark charts and faster tables." },
  { tone: "success", title: "Payment received", text: "$1,250.00 from Northwind is in your balance." },
  { tone: "warning", title: "Card expires soon", text: "Update it before December 31 to avoid a pause." },
  { tone: "danger", title: "Sync failed", text: "We could not reach your bank. Try again in a few minutes." },
] as const;

export default function AlertDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {alerts.map((alert) => (
        <Alert key={alert.tone} tone={alert.tone}>
          <AlertTitle>{alert.title}</AlertTitle>
          <AlertDescription>{alert.text}</AlertDescription>
        </Alert>
      ))}
    </div>
  );
}
