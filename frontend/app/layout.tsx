import type { Metadata } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import IconSprite from "@/components/IconSprite";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-montserrat",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alpha Placement | Your Path Abroad, Guided by Experts You Can Trust",
  description:
    "Alpha Placement Foreign Employment (Pvt) Ltd: honest visa consultancy, overseas education guidance and ethical recruitment for Germany, Ireland and the Netherlands.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${openSans.variable}`}>
      <body>
        <IconSprite />
        {children}
      </body>
    </html>
  );
}
