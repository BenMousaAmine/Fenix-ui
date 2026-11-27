"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type TypewriterProps = {
  words: ReadonlyArray<string>;
  typeSpeed?: number;
  deleteSpeed?: number;
  pause?: number;
  loop?: boolean;
  className?: string;
  caretClassName?: string;
};

function Typewriter({ words, typeSpeed = 70, deleteSpeed = 40, pause = 1600, loop = true, className, caretClassName }: TypewriterProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const word = words[index % words.length] ?? "";

  useEffect(() => {
    if (reduce) return;
    const done = !deleting && text === word;
    const empty = deleting && text === "";
    const last = !loop && index === words.length - 1;
    if (done && last) return;
    const delay = done ? pause : deleting ? deleteSpeed : typeSpeed + Math.random() * 40;
    const timer = window.setTimeout(() => {
      if (done) setDeleting(true);
      else if (empty) {
        setDeleting(false);
        setIndex((value) => value + 1);
      } else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [text, deleting, word, index, words.length, loop, pause, typeSpeed, deleteSpeed, reduce]);

  return (
    <span data-slot="typewriter" className={cn("inline-flex items-baseline", className)} aria-live="polite">
      <span className="sr-only">{word}</span>
      <span aria-hidden="true">{reduce ? word : text}</span>
      <span aria-hidden="true" data-fenix-motion className={cn("ml-0.5 inline-block h-[1em] w-[0.08em] translate-y-[0.12em] bg-current [animation:fenix-caret_1s_steps(1)_infinite]", caretClassName)} />
    </span>
  );
}

export { Typewriter };
