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
  badge?: "New" | "Sale" | "Bestseller" | "Low stock";
  description: string;
  stock: number;
};

const colors = {
  black: { name: "Black", hex: "#1f2026" },
  sand: { name: "Sand", hex: "#d9c7a7" },
  olive: { name: "Olive", hex: "#6b7a46" },
  navy: { name: "Navy", hex: "#22325e" },
  terracotta: { name: "Terracotta", hex: "#c0623f" },
  white: { name: "White", hex: "#f2f0ea" },
  silver: { name: "Silver", hex: "#bfc3c9" },
  blush: { name: "Blush", hex: "#e7b9b4" },
} satisfies Record<string, ProductColor>;

const products: ReadonlyArray<Product> = [
  { id: "p1", name: "Waxed canvas jacket", brand: "Nordvik", category: "Clothing", price: 189, compareAt: 239, rating: 4.7, reviews: 214, icon: "shirt", hue: 70, colors: [colors.olive, colors.black, colors.sand], sizes: ["XS", "S", "M", "L", "XL"], badge: "Sale", description: "Waxed cotton canvas, waterproof and breathable. Snap-button pockets and a detachable hood.", stock: 12 },
  { id: "p2", name: "Leather sneakers", brand: "Stride", category: "Shoes", price: 129, rating: 4.5, reviews: 386, icon: "shoe", hue: 30, colors: [colors.white, colors.black], sizes: ["6", "7", "8", "9", "10", "11", "12"], badge: "Bestseller", description: "Vegetable-tanned leather and a recycled rubber sole. Softens up after a few days.", stock: 34 },
  { id: "p3", name: "Automatic watch", brand: "Tempo", category: "Accessories", price: 349, rating: 4.8, reviews: 92, icon: "watch", hue: 220, colors: [colors.silver, colors.black], badge: "New", description: "Automatic movement with a 42-hour power reserve, sapphire crystal, water-resistant to 100 meters.", stock: 5 },
  { id: "p4", name: "City backpack 20 L", brand: "Nordvik", category: "Accessories", price: 119, rating: 4.6, reviews: 158, icon: "backpack", hue: 160, colors: [colors.black, colors.olive, colors.navy], description: "Padded sleeve for 16-inch laptops, anti-theft back pocket and water-repellent fabric.", stock: 21 },
  { id: "p5", name: "Round sunglasses", brand: "Lume", category: "Accessories", price: 95, compareAt: 120, rating: 4.3, reviews: 71, icon: "glasses", hue: 330, colors: [colors.black, colors.terracotta], badge: "Sale", description: "Acetate frame and polarized lenses with UV400 protection.", stock: 3 },
  { id: "p6", name: "Wireless headphones", brand: "Wave", category: "Electronics", price: 229, rating: 4.4, reviews: 512, icon: "headphones", hue: 262, colors: [colors.black, colors.silver, colors.blush], description: "Active noise cancellation, 40 hours of battery life and fast charging in 10 minutes.", stock: 48 },
  { id: "p7", name: "Stoneware mug", brand: "Form", category: "Home", price: 24, rating: 4.9, reviews: 64, icon: "mug", hue: 20, colors: [colors.sand, colors.terracotta, colors.navy], badge: "Low stock", description: "Shaped and glazed by hand in Tuscany. Dishwasher and microwave safe.", stock: 2 },
  { id: "p8", name: "Table lamp", brand: "Form", category: "Home", price: 149, rating: 4.6, reviews: 39, icon: "lamp", hue: 50, colors: [colors.white, colors.black], description: "Dimmable warm light, adjustable arm and a marble base.", stock: 9 },
  { id: "p9", name: "Windproof umbrella", brand: "Nordvik", category: "Accessories", price: 39, rating: 4.2, reviews: 120, icon: "umbrella", hue: 200, colors: [colors.navy, colors.black], description: "Fiberglass frame that withstands gusts up to 100 km/h.", stock: 60 },
  { id: "p10", name: "Silver earrings", brand: "Lume", category: "Jewelry", price: 69, rating: 4.7, reviews: 45, icon: "gem", hue: 300, colors: [colors.silver], badge: "New", description: "Recycled 925 silver with hypoallergenic butterfly backs.", stock: 17 },
];

type Order = {
  id: string;
  date: string;
  status: "processing" | "shipped" | "delivered" | "returned";
  items: ReadonlyArray<{ productId: string; quantity: number; color?: string; size?: string }>;
  total: number;
  tracking?: string;
};

const orders: ReadonlyArray<Order> = [
  { id: "FX-10482", date: "2026-11-24", status: "shipped", items: [{ productId: "p2", quantity: 1, color: "White", size: "9" }, { productId: "p7", quantity: 2, color: "Sand" }], total: 177, tracking: "1Z 999 AA1 0123 4567 84" },
  { id: "FX-10377", date: "2026-11-08", status: "delivered", items: [{ productId: "p4", quantity: 1, color: "Black" }], total: 119 },
  { id: "FX-10251", date: "2026-10-19", status: "delivered", items: [{ productId: "p6", quantity: 1, color: "Silver" }, { productId: "p9", quantity: 1, color: "Navy" }], total: 268 },
  { id: "FX-10103", date: "2026-09-30", status: "returned", items: [{ productId: "p5", quantity: 1, color: "Black" }], total: 95 },
];

const findProduct = (id: string): Product | undefined => products.find((product) => product.id === id);

const price = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: value % 1 === 0 ? 0 : 2, maximumFractionDigits: 2, useGrouping: "always" });

const longDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });

type Review = { id: string; author: string; rating: number; title: string; text: string; date: string; verified: boolean; helpful: number; fit?: string };

const reviews: ReadonlyArray<Review> = [
  { id: "r1", author: "Emma C.", rating: 5, title: "Perfect for New York rain", text: "I wore it all October: not a drop gets through and it doesn't make you sweat. Fits perfectly.", date: "Nov 12, 2026", verified: true, helpful: 24, fit: "True to size" },
  { id: "r2", author: "Mark B.", rating: 4, title: "Great, but needs some breaking in", text: "The fabric is stiff for the first few days, then it softens. The pockets are super handy.", date: "Nov 3, 2026", verified: true, helpful: 11, fit: "True to size" },
  { id: "r3", author: "Sarah C.", rating: 5, title: "Top quality", text: "Perfect stitching and a gorgeous olive color, even nicer in person.", date: "Oct 28, 2026", verified: true, helpful: 8, fit: "Runs a bit large" },
  { id: "r4", author: "Luke F.", rating: 3, title: "Sleeves a bit short", text: "Well made, but with my long arms the sleeves are borderline.", date: "Oct 20, 2026", verified: false, helpful: 5, fit: "Runs small" },
  { id: "r5", author: "Elena M.", rating: 2, title: "The hood comes off too easily", text: "The hood buttons are weak. Everything else is fine.", date: "Oct 11, 2026", verified: true, helpful: 3 },
];

const reviewDistribution: [number, number, number, number, number] = [141, 48, 15, 6, 4];

export { colors as productColors, findProduct, longDate, orders, price, products, reviewDistribution, reviews };
export type { Order, Product, ProductColor, ProductIcon, Review };
