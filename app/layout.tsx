import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "SariTally | Utang, benta, at stock ng sari-sari store mo",
  description:
    "Nasa phone mo na ang listahan ng utang, benta araw-araw, at bilang ng stock. Gumagana kahit walang signal at kusang nagto-total.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tl" className={figtree.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
