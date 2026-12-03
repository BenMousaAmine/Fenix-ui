"use client";

import { useState } from "react";
import { Button } from "@/registry/fenix-ui/ui/button";

export default function ButtonLoading() {
  const [loading, setLoading] = useState(false);

  const save = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1600);
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button loading={loading} onClick={save}>
        Save changes
      </Button>
      <Button variant="outline" disabled>
        Disabled
      </Button>
    </div>
  );
}
