import type { Metadata, Viewport } from "next";
import { Montserrat, Barlow } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

// Montserrat — the typeface serhant.com uses for everything (300–900).
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

// Barlow — kept only for the Brickface wordmark so the logo stays on-brand.
const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brickface, Siding, Roofing, Masonry in NJ | GSBS",
  description: site.description,
  icons: { icon: "/brand/mascot.svg" },
};

export const viewport: Viewport = { themeColor: "#01274A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${barlow.variable}`}>
      <body>{children}</body>
    </html>
  );
}
