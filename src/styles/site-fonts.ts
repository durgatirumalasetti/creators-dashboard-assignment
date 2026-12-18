import { DM_Sans, Figtree, Urbanist } from "next/font/google";
import { cx } from "@/lib/cx";

/* Extra typefaces offered in "Make it yours" — only loaded by the website step. */
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], weight: ["400", "500", "600"] });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], weight: ["400", "500", "600"] });
const urbanist = Urbanist({ variable: "--font-urbanist", subsets: ["latin"], weight: ["400", "500", "600"] });

export const siteFontVariables = cx(figtree.variable, dmSans.variable, urbanist.variable);
