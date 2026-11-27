"use client";

import { motion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";

type SplitBy = "words" | "chars";
type SplitVariant = "rise" | "fade" | "blur" | "mask";

type SplitTextProps = {
  text: string;
  by?: SplitBy;
  variant?: SplitVariant;
  stagger?: number;
  delay?: number;
  once?: boolean;
  className?: string;
  as?: "span" | "p" | "h1" | "h2" | "h3";
};

const pieces: Record<SplitVariant, Variants> = {
  rise: { hidden: { opacity: 0, y: "0.5em" }, visible: { opacity: 1, y: 0 } },
  fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  blur: { hidden: { opacity: 0, filter: "blur(8px)" }, visible: { opacity: 1, filter: "blur(0px)" } },
  mask: { hidden: { y: "110%" }, visible: { y: 0 } },
};

function SplitText({ text, by = "words", variant = "rise", stagger, delay = 0, once = true, className, as = "span" }: SplitTextProps) {
  const Tag = motion[as];
  const tokens = by === "words" ? text.split(/(\s+)/) : Array.from(text);
  const step = stagger ?? (by === "words" ? 0.06 : 0.025);
  return (
    <Tag
      data-slot="split-text"
      aria-label={text}
      className={cn("inline-block", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.5 }}
      transition={{ staggerChildren: step, delayChildren: delay }}
    >
      {tokens.map((token, index) =>
        /^\s+$/.test(token) ? (
          <span key={index} aria-hidden="true">
            {token}
          </span>
        ) : (
          <span key={index} aria-hidden="true" className={cn("inline-block", variant === "mask" && "overflow-hidden pb-[0.1em] align-bottom")}>
            <motion.span className="inline-block whitespace-pre" variants={pieces[variant]} transition={spring.smooth}>
              {token}
            </motion.span>
          </span>
        ),
      )}
    </Tag>
  );
}

export { SplitText };
