import { flushSync } from "react-dom";

const revealTime = 750;

const pressable = "a, button, input, label, [role=radio], [role=tab], [role=switch], [role=checkbox]";

type Origin = { x: number; y: number };

function inView(rect: DOMRect): boolean {
  return rect.width > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
}

function originOf(selector: string): Origin {
  const rect = [...document.querySelectorAll(selector)].map((node) => node.getBoundingClientRect()).find(inView);
  if (!rect) return { x: window.innerWidth / 2, y: 0 };
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

function growCircle({ x, y }: Origin) {
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] }, { duration: revealTime, easing: "cubic-bezier(0.3, 0, 0.1, 1)", pseudoElement: "::view-transition-new(root)" });
}

function passClick(transition: ViewTransition) {
  function forward(event: MouseEvent) {
    if (event.target !== document.documentElement) return;
    transition.skipTransition();
    transition.finished
      .then(() => {
        const target = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>(pressable);
        target?.focus();
        target?.click();
      })
      .catch(() => undefined);
  }
  document.addEventListener("click", forward, { capture: true });
  transition.finished.finally(() => document.removeEventListener("click", forward, { capture: true })).catch(() => undefined);
}

function reveal(update: () => void, from: string) {
  if (!("startViewTransition" in document)) {
    update();
    return;
  }
  const origin = originOf(from);
  const transition = document.startViewTransition(() => flushSync(update));
  passClick(transition);
  transition.ready.then(() => growCircle(origin)).catch(() => undefined);
}

export { reveal };
