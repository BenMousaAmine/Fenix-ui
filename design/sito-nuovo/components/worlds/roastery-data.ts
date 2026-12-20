type Bag = { id: string; coffee: string; amount: string; grind: string; roasted: string };

type Order = { id: string; customer: string; pickup: string; bags: ReadonlyArray<Bag> };

const orders: ReadonlyArray<Order> = [
  {
    id: "1084",
    customer: "Bar Lento",
    pickup: "14:00",
    bags: [
      { id: "a", coffee: "Kochere, washed", amount: "2 × 1 kg", grind: "Whole beans", roasted: "Thu 17" },
      { id: "b", coffee: "Huila decaf", amount: "1 × 250 g", grind: "Moka", roasted: "Wed 16" },
      { id: "c", coffee: "House espresso", amount: "4 × 1 kg", grind: "Espresso", roasted: "Thu 17" },
    ],
  },
  {
    id: "1086",
    customer: "Ines Moreau",
    pickup: "14:00",
    bags: [
      { id: "a", coffee: "Sidra, natural", amount: "1 × 250 g", grind: "V60", roasted: "Thu 17" },
      { id: "b", coffee: "Kochere, washed", amount: "1 × 250 g", grind: "V60", roasted: "Thu 17" },
    ],
  },
  { id: "1087", customer: "Officina Bookshop", pickup: "14:00", bags: [{ id: "a", coffee: "House espresso", amount: "3 × 1 kg", grind: "Whole beans", roasted: "Thu 17" }] },
  {
    id: "1089",
    customer: "Jonas Pohl",
    pickup: "17:30",
    bags: [
      { id: "a", coffee: "Huila decaf", amount: "2 × 250 g", grind: "French press", roasted: "Wed 16" },
      { id: "b", coffee: "Sidra, natural", amount: "1 × 250 g", grind: "Whole beans", roasted: "Thu 17" },
    ],
  },
  { id: "1090", customer: "Café Norte", pickup: "17:30", bags: [{ id: "a", coffee: "Kochere, washed", amount: "5 × 1 kg", grind: "Whole beans", roasted: "Thu 17" }] },
];

export { orders };
export type { Order };
