import type { Metadata } from "next";
import { Inter, Instrument_Serif, Dancing_Script } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-inter" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
});
const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dancing",
});

export const metadata: Metadata = {
  title: "Grants Dashboard — Global Grant Intelligence",
  description: "Grants Dashboard tracks grants worldwide and manages your applications, powered by Gemini AI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${instrument.variable} ${dancing.variable}`}>
      <body>
        <Navbar />
        <main className="pt-24">{children}</main>
      </body>
    </html>
  );
}
