"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type NumberTickerProps = {
  value: number;
  format?: Intl.NumberFormatOptions;
  locale?: string;
  className?: string;
};

const digits = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

function Digit({ digit, still }: { digit: number; still: boolean }) {
  return (
    <span className="relative inline-block h-[1lh] w-[1ch] overflow-hidden">
      <motion.span
        className="absolute inset-x-0 top-0 flex flex-col"
        initial={false}
        animate={{ y: `${-digit * 10}%` }}
        transition={still ? { duration: 0 } : { type: "spring", stiffness: 210, damping: 26, mass: 0.8 }}
      >
        {digits.map((value) => (
          <span key={value} className="h-[1lh] text-center">
            {value}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function NumberTicker({ value, format, locale = "it-IT", className }: NumberTickerProps) {
  const still = Boolean(useReducedMotion());
  const text = new Intl.NumberFormat(locale, format).format(value);
  const characters = Array.from(text);
  const digitCount = characters.filter((character) => /\d/.test(character)).length;
  let seen = 0;
  return (
    <span data-slot="number-ticker" className={cn("inline-flex tabular-nums leading-none", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex">
        {characters.map((character, index) => {
          if (!/\d/.test(character)) {
            return (
              <span key={`symbol-${index}-${character}`} className="inline-block h-[1lh]">
                {character}
              </span>
            );
          }
          const place = digitCount - seen;
          seen += 1;
          return <Digit key={`digit-${place}`} digit={Number(character)} still={still} />;
        })}
      </span>
    </span>
  );
}

export { NumberTicker };
