import { Figtree, Geist, Geist_Mono, Newsreader, Schibsted_Grotesk, Zilla_Slab } from "next/font/google";

const zilla = Zilla_Slab({ variable: "--font-zilla", subsets: ["latin"], weight: ["400", "500", "600"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], preload: false });
const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"], preload: false });
const schibsted = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"], preload: false });
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], preload: false });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], preload: false });

export const fontVariables = [zilla, geistMono, geist, schibsted, newsreader, figtree].map((font) => font.variable).join(" ");
