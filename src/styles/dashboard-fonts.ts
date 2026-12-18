import { Manrope } from "next/font/google";

/* Manrope — sidebar avatars and account block (only loaded by the dashboard). */
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["400", "500", "600"] });

export const dashboardFontVariables = manrope.variable;
