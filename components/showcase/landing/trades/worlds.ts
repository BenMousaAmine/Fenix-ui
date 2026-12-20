import type { ScopeTheme } from "@/components/showcase/landing/trades/scope";

type WorldId = "roastery" | "clinic" | "flats";

type Brief = { who: string; first: string; worst: string; layout: string };

type World = {
  id: WorldId;
  phrase: string;
  short: string;
  product: string;
  theme: ScopeTheme;
  brief: Brief;
  waiting: string;
  empty: { title: string; text: string };
  failed: { title: string; text: string };
};

const worlds: ReadonlyArray<World> = [
  {
    id: "roastery",
    phrase: "a coffee roastery",
    short: "Coffee roastery",
    product: "Passo Roasters",
    theme: { primary: { l: 0.5, c: 0.095, h: 142 }, neutral: "warm", radius: 0.25, font: "var(--font-zilla), serif" },
    brief: {
      who: "One person at the packing bench, hands busy, two courier pickups a day",
      first: "Which box goes out next, and what is still missing from it",
      worst: "The wrong grind in the box",
      layout: "A queue with the open order beside it. Not a table of orders",
    },
    waiting: "Laying out today's boxes",
    empty: { title: "Every box is on its way", text: "New orders appear here as they come in, the next pickup first." },
    failed: { title: "Today's orders did not load", text: "What you already ticked is saved. Check the connection and try again." },
  },
  {
    id: "clinic",
    phrase: "a dental clinic",
    short: "Dental clinic",
    product: "Studio Egger",
    theme: { primary: { l: 0.53, c: 0.17, h: 2 }, neutral: "cool", radius: 0.875, font: "var(--font-figtree), sans-serif" },
    brief: {
      who: "The receptionist, phone in hand, with a patient waiting on the line",
      first: "Where the next gap is, long enough for this treatment",
      worst: "Two patients in the same chair",
      layout: "The day by chair, with the gaps in front. Not a list, which hides them",
    },
    waiting: "Checking the three chairs",
    empty: { title: "No appointments on this day", text: "All three chairs are free. The first booking will appear here." },
    failed: { title: "The calendar did not load", text: "Nothing was booked or moved. Try again before you promise a time." },
  },
  {
    id: "flats",
    phrase: "nine rented flats",
    short: "Nine rented flats",
    product: "Via Mazzini 12",
    theme: { primary: { l: 0.8, c: 0.155, h: 88 }, neutral: "neutral", radius: 0, font: "var(--font-newsreader), serif" },
    brief: {
      who: "The owner, two minutes a day, on the side of another job",
      first: "Has everyone paid, and if not, who",
      worst: "A reminder sent to someone who already paid",
      layout: "One sentence with the answer, then the building. Not four number cards",
    },
    waiting: "Adding up the rents",
    empty: { title: "No flats yet", text: "Add the first one and its rent will show up here every month." },
    failed: { title: "The bank did not answer", text: "These payments may be out of date, so reminders are off until it does." },
  },
];

function worldById(id: WorldId): World {
  return worlds.find((world) => world.id === id) ?? (worlds[0] as World);
}

export { worldById, worlds };
export type { World, WorldId };
