"use client";

import type { MouseEvent, ReactElement } from "react";
import confetti, { type Options } from "canvas-confetti";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";

const brandColors = ["#2b6bff", "#7c5cff", "#22b8cf", "#f5b301", "#f06595"];

function fireConfetti(options: Options = {}): void {
  void confetti({ particleCount: 90, spread: 70, startVelocity: 38, ticks: 220, colors: brandColors, disableForReducedMotion: true, ...options });
}

function fireFromElement(element: Element, options: Options = {}): void {
  const rect = element.getBoundingClientRect();
  fireConfetti({ origin: { x: (rect.left + rect.width / 2) / window.innerWidth, y: (rect.top + rect.height / 2) / window.innerHeight }, ...options });
}

type ConfettiTriggerProps = {
  render: ReactElement;
  options?: Options;
};

function ConfettiTrigger({ render, options }: ConfettiTriggerProps) {
  return useRender({
    render,
    props: mergeProps<"button">({ onClick: (event: MouseEvent<HTMLButtonElement>) => fireFromElement(event.currentTarget, options) }, {}),
  });
}

export { ConfettiTrigger, fireConfetti, fireFromElement };
