"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { Marquee } from "@/registry/fenix-ui/effects/marquee";

type Quote = { symbol: string; price: number; change: number };

type TickerProps = {
  quotes?: ReadonlyArray<Quote>;
  live?: boolean;
  interval?: number;
  className?: string;
};

const defaultQuotes: ReadonlyArray<Quote> = [
  { symbol: "FTSE MIB", price: 34812.4, change: 0.42 },
  { symbol: "EUR/USD", price: 1.0842, change: -0.11 },
  { symbol: "BTC", price: 84250, change: 3.12 },
  { symbol: "ORO", price: 2484.6, change: 0.28 },
  { symbol: "ENEL", price: 7.42, change: -0.27 },
  { symbol: "ASML", price: 712.6, change: 1.84 },
  { symbol: "S&P 500", price: 5932.1, change: 0.36 },
  { symbol: "BRENT", price: 72.18, change: -1.04 },
  { symbol: "ETH", price: 3120.5, change: 2.21 },
];

function format(symbol: string, value: number): string {
  const digits = symbol.includes("/") ? 4 : 2;
  return value.toLocaleString("it-IT", { maximumFractionDigits: digits, minimumFractionDigits: digits, useGrouping: "always" });
}

function QuoteItem({ quote }: { quote: Quote }) {
  const previous = useRef(quote.price);
  const [flash, setFlash] = useState<"up" | "down" | null>(null);

  useEffect(() => {
    if (quote.price === previous.current) return;
    setFlash(quote.price > previous.current ? "up" : "down");
    previous.current = quote.price;
    const timer = window.setTimeout(() => setFlash(null), 700);
    return () => window.clearTimeout(timer);
  }, [quote.price]);

  const up = quote.change >= 0;
  return (
    <span className={cn("flex items-center gap-2 rounded-lg px-2 py-1 text-footnote transition-colors duration-500", flash === "up" && "bg-success-soft", flash === "down" && "bg-danger-soft")}>
      <span className="font-semibold">{quote.symbol}</span>
      <span className="tabular-nums">{format(quote.symbol, quote.price)}</span>
      <span className={cn("flex items-center gap-0.5 tabular-nums", up ? "text-success-text" : "text-danger-text")}>
        {up ? <TrendingUp className="size-3" aria-hidden="true" /> : <TrendingDown className="size-3" aria-hidden="true" />}
        {quote.change.toLocaleString("it-IT", { maximumFractionDigits: 2, minimumFractionDigits: 2, signDisplay: "always" })}%
      </span>
    </span>
  );
}

function Ticker({ quotes: initial = defaultQuotes, live = true, interval = 2200, className }: TickerProps) {
  const reduce = useReducedMotion();
  const [quotes, setQuotes] = useState(initial);
  const step = useRef(0);

  useEffect(() => {
    if (!live || reduce) return;
    const timer = window.setInterval(() => {
      step.current += 1;
      const tick = step.current;
      setQuotes((current) =>
        current.map((quote, index) => {
          if ((index + tick) % 3 !== 0) return quote;
          const delta = Math.sin(tick * 1.3 + index) * 0.0018;
          const price = Math.round(quote.price * (1 + delta) * 10000) / 10000;
          return { ...quote, price, change: Math.round((quote.change + delta * 100) * 100) / 100 };
        }),
      );
    }, interval);
    return () => window.clearInterval(timer);
  }, [live, reduce, interval]);

  return (
    <div data-slot="ticker" className={cn("border-y border-border bg-card py-1.5", className)}>
      <Marquee label="Quotazioni di mercato" duration={40} gap="1.5rem">
        {quotes.map((quote) => (
          <QuoteItem key={quote.symbol} quote={quote} />
        ))}
      </Marquee>
      <p className="sr-only">Dati dimostrativi, aggiornati ogni pochi secondi.</p>
    </div>
  );
}

export { Ticker };
