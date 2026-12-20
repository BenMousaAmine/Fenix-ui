import { LoaderFrame, type LoaderProps } from "@/registry/fenix-ui/loaders/loader-frame";

type Point = { x: number; y: number };

const ratio = 0.6;

const stops: ReadonlyArray<Point> = [
  { x: 10, y: 46 },
  { x: 33, y: 20 },
  { x: 60, y: 42 },
  { x: 86, y: 22 },
];

const stepDelay = 420;

const position = (point: Point) => ({ left: `${point.x}%`, top: `${point.y / ratio}%` });

function toSegment(from: Point, to: Point) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  return { from, length: Math.hypot(dx, dy), angle: (Math.atan2(dy, dx) * 180) / Math.PI };
}

const segments = stops.slice(1).map((stop, index) => toSegment(stops[index] ?? stop, stop));

function Segment({ from, length, angle, index }: ReturnType<typeof toSegment> & { index: number }) {
  return (
    <span className="absolute h-[1.4cqw] origin-left -translate-y-1/2 rounded-full bg-foreground/10" style={{ ...position(from), width: `${length.toFixed(2)}%`, rotate: `${angle.toFixed(2)}deg`, transformOrigin: "0 50%" }}>
      <span className="absolute inset-0 origin-left rounded-full bg-primary animate-[fenix-loader-line_3s_infinite_backwards]" style={{ animationDelay: `${index * stepDelay}ms` }} />
    </span>
  );
}

function Stop({ point, index }: { point: Point; index: number }) {
  return (
    <span className="absolute size-[6cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border-[0.9cqw] border-border bg-card" style={position(point)}>
      <span className="absolute -inset-[0.9cqw] rounded-full border-[1.5cqw] border-primary bg-card animate-[fenix-loader-stop_3s_infinite_backwards]" style={{ animationDelay: `${index * stepDelay + 60}ms` }} />
    </span>
  );
}

function Pin({ point }: { point: Point }) {
  return (
    <span className="absolute h-[17cqw] w-[13cqw] -translate-x-1/2 -translate-y-full" style={position(point)}>
      <span className="absolute inset-0 animate-[fenix-loader-pin_3s_infinite_backwards]" style={{ animationDelay: `${segments.length * stepDelay + 160}ms` }}>
        <span className="absolute left-1/2 top-0 size-[11cqw] -translate-x-1/2 rotate-45 rounded-full rounded-br-none bg-primary" />
        <span className="absolute left-1/2 top-[3.5cqw] size-[4cqw] -translate-x-1/2 rounded-full bg-primary-foreground" />
      </span>
    </span>
  );
}

function RouteLoader({ label = "Planning the route", className }: LoaderProps) {
  const last = stops[stops.length - 1];
  return (
    <LoaderFrame name="route" label={label} className={className}>
      {segments.map((segment, index) => (
        <Segment key={index} {...segment} index={index} />
      ))}
      {stops.map((point, index) => (
        <Stop key={index} point={point} index={index} />
      ))}
      {last && <Pin point={last} />}
    </LoaderFrame>
  );
}

export { RouteLoader };
