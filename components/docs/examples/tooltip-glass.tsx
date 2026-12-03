"use client";

import { Heart, MessageCircle, Send } from "lucide-react";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/registry/fenix-ui/ui/tooltip";

const actions = [
  { label: "Like", icon: Heart },
  { label: "Comment", icon: MessageCircle },
  { label: "Send", icon: Send },
];

export default function TooltipGlass() {
  return (
    <TooltipProvider>
      <div className="flex items-center gap-2">
        {actions.map((action) => (
          <Tooltip key={action.label}>
            <TooltipTrigger render={<Button variant="glass" size="icon" aria-label={action.label} />}>
              <action.icon />
            </TooltipTrigger>
            <TooltipContent material="glass">{action.label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
