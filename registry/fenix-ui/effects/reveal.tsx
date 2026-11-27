"use client";

import type { ReactNode } from "react";
import { motion, type HTMLMotionProps, type Variants } from "motion/react";
import { spring, stagger as defaultStagger } from "@/registry/fenix-ui/lib/motion";

type RevealVariant = "fade" | "up" | "down" | "blur" | "scale";

const variants: Record<RevealVariant, Variants> = {
  fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  up: { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } },
  down: { hidden: { opacity: 0, y: -24 }, visible: { opacity: 1, y: 0 } },
  blur: { hidden: { opacity: 0, y: 8, filter: "blur(10px)" }, visible: { opacity: 1, y: 0, filter: "blur(0px)" } },
  scale: { hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } },
};

type RevealProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children?: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  once?: boolean;
  amount?: number;
};

function Reveal({ variant = "up", delay = 0, once = true, amount = 0.3, children, ...props }: RevealProps) {
  return (
    <motion.div
      data-slot="reveal"
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants[variant]}
      transition={{ ...spring.smooth, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type RevealGroupProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children?: ReactNode;
  stagger?: number;
  once?: boolean;
  amount?: number;
};

function RevealGroup({ stagger = defaultStagger, once = true, amount = 0.2, children, ...props }: RevealGroupProps) {
  return (
    <motion.div
      data-slot="reveal-group"
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger } } }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type RevealItemProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children?: ReactNode;
  variant?: RevealVariant;
};

function RevealItem({ variant = "up", children, ...props }: RevealItemProps) {
  return (
    <motion.div data-slot="reveal-item" variants={variants[variant]} transition={spring.smooth} {...props}>
      {children}
    </motion.div>
  );
}

export { Reveal, RevealGroup, RevealItem };
