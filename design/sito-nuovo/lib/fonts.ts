import { Figtree, Geist, Geist_Mono, Newsreader, Schibsted_Grotesk, Zilla_Slab } from "next/font/google";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const schibsted = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"] });
const zilla = Zilla_Slab({ variable: "--font-zilla", subsets: ["latin"], weight: ["400", "500", "600"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"] });

export const fontVariables = [geist, geistMono, schibsted, zilla, figtree, newsreader].map((font) => font.variable).join(" ");
