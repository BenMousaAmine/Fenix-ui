"use client";

import { Button } from "@/registry/fenix-ui/ui/button";
import { toast, Toaster } from "@/registry/fenix-ui/ui/toast";

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

export default function ToastDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button variant="outline" onClick={() => toast("Event created", { description: "Friday, December 4 at 10:00 AM" })}>
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success("Changes saved")}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.error("Payment failed", { description: "The card was declined." })}>
        Error
      </Button>
      <Button variant="outline" onClick={() => toast("File moved to trash", { action: { label: "Undo", onClick: () => toast.success("File restored") } })}>
        With action
      </Button>
      <Button variant="outline" onClick={() => toast.promise(wait(1600), { loading: "Uploading…", success: "Upload complete", error: "Upload failed" })}>
        Promise
      </Button>
      <Toaster position="bottom-right" />
    </div>
  );
}
