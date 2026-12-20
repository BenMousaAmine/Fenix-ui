type Flat = { id: string; tenant: string; rent: number; paidOn: string | null };

const daysLate = 13;

const floors: ReadonlyArray<{ name: string; flats: ReadonlyArray<Flat> }> = [
  {
    name: "Third floor",
    flats: [
      { id: "3A", tenant: "Rossi", rent: 820, paidOn: "1 Dec" },
      { id: "3B", tenant: "Okafor", rent: 640, paidOn: "3 Dec" },
      { id: "3C", tenant: "Weiss", rent: 860, paidOn: "2 Dec" },
    ],
  },
  {
    name: "Second floor",
    flats: [
      { id: "2A", tenant: "Silva", rent: 820, paidOn: "4 Dec" },
      { id: "2B", tenant: "Priya Nair", rent: 640, paidOn: null },
      { id: "2C", tenant: "Galli", rent: 860, paidOn: "1 Dec" },
    ],
  },
  {
    name: "First floor",
    flats: [
      { id: "1A", tenant: "Haddad", rent: 790, paidOn: "5 Dec" },
      { id: "1B", tenant: "Lund", rent: 690, paidOn: "2 Dec" },
      { id: "1C", tenant: "Tom Becker", rent: 840, paidOn: null },
    ],
  },
];

const flats = floors.flatMap((floor) => floor.flats);

const euro = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export { daysLate, euro, flats, floors };
export type { Flat };
