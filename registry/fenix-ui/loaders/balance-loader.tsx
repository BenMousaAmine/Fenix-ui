import { LoaderFrame, type LoaderProps } from "@/registry/fenix-ui/loaders/loader-frame";

const columns: ReadonlyArray<ReadonlyArray<number>> = [
  [4, 7, 1, 9, 3, 6],
  [8, 2, 5, 0, 7, 3],
  [1, 6, 9, 4, 2, 8],
  [5, 3, 0, 7, 8, 1],
  [9, 4, 2, 6, 1, 5],
  [2, 8, 7, 3, 5, 0],
];

const separators: Readonly<Record<number, string>> = { 0: ",", 3: "." };

function Tile() {
  return (
    <span className="flex h-[12.5%] w-full items-center justify-center">
      <span className="h-[68%] w-[72%] rounded-[2cqw] bg-foreground/80" />
    </span>
  );
}

function DigitColumn({ digits, index }: { digits: ReadonlyArray<number>; index: number }) {
  return (
    <span className="relative h-full w-[12cqw] overflow-hidden [mask-image:linear-gradient(transparent,#000_26%,#000_74%,transparent)]">
      <span className="absolute inset-x-0 top-0 flex h-[800%] flex-col animate-[fenix-loader-roll_2.4s_infinite]" style={{ animationDelay: `${index * 110}ms` }}>
        <Tile />
        {digits.map((digit) => (
          <span key={digit} className="flex h-[12.5%] w-full items-center justify-center">
            {digit}
          </span>
        ))}
        <Tile />
      </span>
    </span>
  );
}

function BalanceLoader({ label = "Updating your balance", className }: LoaderProps) {
  return (
    <LoaderFrame name="balance" label={label} className={className}>
      <div className="absolute inset-x-0 top-1/2 flex h-[24cqw] -translate-y-1/2 items-stretch justify-center text-[16cqw] font-semibold leading-none tabular-nums">
        {columns.map((digits, index) => (
          <span key={index} className="flex">
            <DigitColumn digits={digits} index={index} />
            {separators[index] && <span className="self-center text-muted-foreground">{separators[index]}</span>}
          </span>
        ))}
      </div>
      <span className="absolute inset-x-[6%] bottom-[16%] h-px bg-border" />
    </LoaderFrame>
  );
}

export { BalanceLoader };
