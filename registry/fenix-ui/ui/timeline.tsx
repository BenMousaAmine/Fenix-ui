import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = {
  neutral: "bg-card text-muted-foreground ring-border",
  primary: "bg-fenix-blue-3 text-fenix-blue-11 ring-fenix-blue-6",
  success: "bg-success-soft text-success-text ring-fenix-green-6",
  warning: "bg-warning-soft text-warning-text ring-fenix-amber-6",
  danger: "bg-danger-soft text-danger-text ring-fenix-red-6",
} as const;

function Timeline({ className, ...props }: ComponentProps<"ol">) {
  return <ol data-slot="timeline" className={cn("flex flex-col", className)} {...props} />;
}

type TimelineItemProps = Omit<ComponentProps<"li">, "title"> & {
  title: ReactNode;
  time?: ReactNode;
  icon?: ReactNode;
  tone?: keyof typeof tones;
};

function TimelineItem({ title, time, icon, tone = "neutral", className, children, ...props }: TimelineItemProps) {
  return (
    <li data-slot="timeline-item" className={cn("group/timeline relative flex gap-3 pb-6 last:pb-0", className)} {...props}>
      <span aria-hidden="true" className="absolute left-4 top-9 h-[calc(100%-2.5rem)] w-px -translate-x-1/2 bg-border group-last/timeline:hidden" />
      <span aria-hidden="true" className={cn("relative flex size-8 shrink-0 items-center justify-center rounded-full ring-1 [&_svg]:size-4", tones[tone])}>
        {icon ?? <span className="size-2 rounded-full bg-current" />}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1 pt-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <p className="text-body-sm font-medium">{title}</p>
          {time && <span className="text-caption tabular-nums text-muted-foreground">{time}</span>}
        </div>
        {children && <div className="text-body-sm text-muted-foreground">{children}</div>}
      </div>
    </li>
  );
}

export { Timeline, TimelineItem };
