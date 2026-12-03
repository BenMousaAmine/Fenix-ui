"use client";

import { useState } from "react";
import { Rating } from "@/registry/fenix-ui/ui/rating";

export default function RatingDemo() {
  const [value, setValue] = useState(3.5);
  return (
    <div className="flex flex-col items-center gap-2">
      <Rating value={value} onValueChange={setValue} allowHalf size="lg" label="Your rating" />
      <span className="text-footnote tabular-nums text-muted-foreground">{value} out of 5</span>
    </div>
  );
}
