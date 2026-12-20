type Visit = { start: number; end: number; patient: string; treatment: string; fresh?: boolean };

type Slot = { start: number; end: number; visit: Visit | null };

const dayStart = 510;
const dayEnd = 750;
const now = 590;
const caller = { patient: "Lena Hofer", treatment: "Filling", minutes: 30 };

const chairs: ReadonlyArray<{ name: string; visits: ReadonlyArray<Visit> }> = [
  {
    name: "Chair 1",
    visits: [
      { start: 510, end: 555, patient: "Marta Conti", treatment: "Cleaning" },
      { start: 555, end: 630, patient: "Paul Reiter", treatment: "Root canal" },
      { start: 645, end: 705, patient: "Aylin Demir", treatment: "Crown" },
    ],
  },
  {
    name: "Chair 2",
    visits: [
      { start: 525, end: 600, patient: "Giulia Ferri", treatment: "Implant" },
      { start: 660, end: 720, patient: "Noah Lang", treatment: "Extraction" },
    ],
  },
  {
    name: "Chair 3",
    visits: [
      { start: 510, end: 540, patient: "Emil Kraus", treatment: "Braces" },
      { start: 540, end: 615, patient: "Sofia Riva", treatment: "Check-up" },
      { start: 615, end: 690, patient: "Ida Holm", treatment: "Bridge" },
    ],
  },
];

function clock(minutes: number): string {
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
}

function toSlots(visits: ReadonlyArray<Visit>): Array<Slot> {
  const sorted = visits.toSorted((a, b) => a.start - b.start);
  const slots: Array<Slot> = [];
  let cursor = dayStart;
  for (const visit of sorted) {
    if (visit.start > cursor) slots.push({ start: cursor, end: visit.start, visit: null });
    slots.push({ start: visit.start, end: visit.end, visit });
    cursor = visit.end;
  }
  if (cursor < dayEnd) slots.push({ start: cursor, end: dayEnd, visit: null });
  return slots;
}

function fits(slot: Slot): boolean {
  return slot.visit === null && slot.start >= now && slot.end - slot.start >= caller.minutes;
}

export { caller, chairs, clock, dayEnd, dayStart, fits, now, toSlots };
export type { Slot, Visit };
