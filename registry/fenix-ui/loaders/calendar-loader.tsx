import { cn } from "@/lib/utils";
import { LoaderFrame, type LoaderProps } from "@/registry/fenix-ui/loaders/loader-frame";

const days = Array.from({ length: 28 }, (_, index) => index);

const marked: ReadonlySet<number> = new Set([3, 11, 12, 13, 22]);

function Day({ day }: { day: number }) {
  return (
    <span className="relative rounded-[1.2cqw] bg-foreground/8">
      <span className={cn("absolute inset-0 rounded-[1.2cqw] animate-[fenix-loader-day_2.8s_infinite_backwards]", marked.has(day) ? "bg-primary" : "bg-foreground/25")} style={{ animationDelay: `${day * 32}ms` }} />
    </span>
  );
}

function CalendarLoader({ label = "Checking the dates", className }: LoaderProps) {
  return (
    <LoaderFrame name="calendar" label={label} className={className}>
      <div className="absolute inset-x-[16%] bottom-[4%] top-[10%] flex flex-col rounded-[3cqw] border border-border bg-card">
        <span className="h-[20%] shrink-0 rounded-t-[3cqw] border-b border-border bg-muted" />
        <span className="grid flex-1 grid-cols-7 gap-[3%] p-[5%]">
          {days.map((day) => (
            <Day key={day} day={day} />
          ))}
        </span>
      </div>
      <span className="absolute left-[30%] top-[4%] h-[14%] w-[2.5%] rounded-full bg-muted-foreground" />
      <span className="absolute right-[30%] top-[4%] h-[14%] w-[2.5%] rounded-full bg-muted-foreground" />
    </LoaderFrame>
  );
}

export { CalendarLoader };
