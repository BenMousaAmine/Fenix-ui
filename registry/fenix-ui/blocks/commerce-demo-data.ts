type ProductIcon = "shirt" | "shoe" | "watch" | "backpack" | "glasses" | "headphones" | "mug" | "lamp" | "umbrella" | "gem";

type ProductColor = { name: string; hex: string };

type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  compareAt?: number;
  rating: number;
  reviews: number;
  icon: ProductIcon;
  hue: number;
  colors: ReadonlyArray<ProductColor>;
  sizes?: ReadonlyArray<string>;
  badge?: "Novità" | "Saldi" | "Più venduto" | "Ultimi pezzi";
  description: string;
  stock: number;
};

const colors = {
  nero: { name: "Nero", hex: "#1f2026" },
  sabbia: { name: "Sabbia", hex: "#d9c7a7" },
  oliva: { name: "Oliva", hex: "#6b7a46" },
  blu: { name: "Blu notte", hex: "#22325e" },
  terracotta: { name: "Terracotta", hex: "#c0623f" },
  bianco: { name: "Bianco", hex: "#f2f0ea" },
  argento: { name: "Argento", hex: "#bfc3c9" },
  rosa: { name: "Rosa cipria", hex: "#e7b9b4" },
} satisfies Record<string, ProductColor>;

const products: ReadonlyArray<Product> = [
  { id: "p1", name: "Giacca in tela cerata", brand: "Nordvik", category: "Abbigliamento", price: 189, compareAt: 239, rating: 4.7, reviews: 214, icon: "shirt", hue: 70, colors: [colors.oliva, colors.nero, colors.sabbia], sizes: ["XS", "S", "M", "L", "XL"], badge: "Saldi", description: "Tela di cotone cerata, impermeabile e traspirante. Tasche con bottoni a pressione e cappuccio staccabile.", stock: 12 },
  { id: "p2", name: "Sneaker in pelle", brand: "Passo", category: "Scarpe", price: 129, rating: 4.5, reviews: 386, icon: "shoe", hue: 30, colors: [colors.bianco, colors.nero], sizes: ["38", "39", "40", "41", "42", "43", "44"], badge: "Più venduto", description: "Pelle conciata al vegetale, suola in gomma riciclata. Si ammorbidisce dopo pochi giorni.", stock: 34 },
  { id: "p3", name: "Orologio automatico", brand: "Tempra", category: "Accessori", price: 349, rating: 4.8, reviews: 92, icon: "watch", hue: 220, colors: [colors.argento, colors.nero], badge: "Novità", description: "Movimento automatico con 42 ore di riserva, vetro zaffiro, impermeabile fino a 100 metri.", stock: 5 },
  { id: "p4", name: "Zaino da città 20 L", brand: "Nordvik", category: "Accessori", price: 119, rating: 4.6, reviews: 158, icon: "backpack", hue: 160, colors: [colors.nero, colors.oliva, colors.blu], description: "Scomparto imbottito per portatile da 16 pollici, tasca antifurto sul retro e tessuto idrorepellente.", stock: 21 },
  { id: "p5", name: "Occhiali da sole tondi", brand: "Lume", category: "Accessori", price: 95, compareAt: 120, rating: 4.3, reviews: 71, icon: "glasses", hue: 330, colors: [colors.nero, colors.terracotta], badge: "Saldi", description: "Montatura in acetato, lenti polarizzate con protezione UV400.", stock: 3 },
  { id: "p6", name: "Cuffie senza fili", brand: "Onda", category: "Elettronica", price: 229, rating: 4.4, reviews: 512, icon: "headphones", hue: 262, colors: [colors.nero, colors.argento, colors.rosa], description: "Cancellazione attiva del rumore, 40 ore di autonomia e ricarica rapida in 10 minuti.", stock: 48 },
  { id: "p7", name: "Tazza in gres", brand: "Forma", category: "Casa", price: 24, rating: 4.9, reviews: 64, icon: "mug", hue: 20, colors: [colors.sabbia, colors.terracotta, colors.blu], badge: "Ultimi pezzi", description: "Fatta e smaltata a mano in Toscana. Va in lavastoviglie e nel microonde.", stock: 2 },
  { id: "p8", name: "Lampada da tavolo", brand: "Forma", category: "Casa", price: 149, rating: 4.6, reviews: 39, icon: "lamp", hue: 50, colors: [colors.bianco, colors.nero], description: "Luce calda regolabile, braccio orientabile e base in marmo.", stock: 9 },
  { id: "p9", name: "Ombrello antivento", brand: "Nordvik", category: "Accessori", price: 39, rating: 4.2, reviews: 120, icon: "umbrella", hue: 200, colors: [colors.blu, colors.nero], description: "Telaio in fibra di vetro, resiste a raffiche fino a 100 km/h.", stock: 60 },
  { id: "p10", name: "Orecchini in argento", brand: "Lume", category: "Gioielli", price: 69, rating: 4.7, reviews: 45, icon: "gem", hue: 300, colors: [colors.argento], badge: "Novità", description: "Argento 925 riciclato, chiusura a farfalla anallergica.", stock: 17 },
];

type Order = {
  id: string;
  date: string;
  status: "in preparazione" | "spedito" | "consegnato" | "reso";
  items: ReadonlyArray<{ productId: string; quantity: number; color?: string; size?: string }>;
  total: number;
  tracking?: string;
};

const orders: ReadonlyArray<Order> = [
  { id: "FX-10482", date: "2026-11-24", status: "spedito", items: [{ productId: "p2", quantity: 1, color: "Bianco", size: "42" }, { productId: "p7", quantity: 2, color: "Sabbia" }], total: 177, tracking: "1Z 999 AA1 0123 4567 84" },
  { id: "FX-10377", date: "2026-11-08", status: "consegnato", items: [{ productId: "p4", quantity: 1, color: "Nero" }], total: 119 },
  { id: "FX-10251", date: "2026-10-19", status: "consegnato", items: [{ productId: "p6", quantity: 1, color: "Argento" }, { productId: "p9", quantity: 1, color: "Blu notte" }], total: 268 },
  { id: "FX-10103", date: "2026-09-30", status: "reso", items: [{ productId: "p5", quantity: 1, color: "Nero" }], total: 95 },
];

const findProduct = (id: string): Product | undefined => products.find((product) => product.id === id);

const price = (value: number) => value.toLocaleString("it-IT", { style: "currency", currency: "EUR", minimumFractionDigits: value % 1 === 0 ? 0 : 2, maximumFractionDigits: 2, useGrouping: "always" });

const longDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });

export { colors as productColors, findProduct, longDate, orders, price, products };
export type { Order, Product, ProductColor, ProductIcon };
