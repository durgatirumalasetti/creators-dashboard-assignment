import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import { SITE } from "@/constants/site";
import { cx } from "@/lib/cx";
import "./globals.css";

/* Lo-fi landing frame typeface */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

/* Product design-system typeface */
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cx(inter.variable, geist.variable)}>
      <body>{children}</body>
    </html>
  );
}
