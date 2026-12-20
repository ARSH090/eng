import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Cinzel,
  Plus_Jakarta_Sans,
  Amiri,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const amiri = Amiri({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kaynat Parveen & Zeeshan Hasan Khan | Engagement Invitation",
  description:
    "With the blessings of Allah, you are cordially invited to the Islamic Engagement Ceremony (Mangni) of Kaynat Parveen & Zeeshan Hasan Khan on Sunday, 10 January 2027 at 1:00 PM, Surmila International, Asansol.",
  openGraph: {
    title: "Kaynat Parveen & Zeeshan Hasan Khan — Engagement Invitation",
    description:
      "Sunday, 10 January 2027 | 1:00 PM • Surmila International, Sripur More, NH19, Ningha, Asansol, West Bengal.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${cinzel.variable} ${jakarta.variable} ${amiri.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#FFFCF5] text-[#514633] font-sans antialiased selection:bg-[#D8C6A0]/40 selection:text-[#342D23]">
        {children}
      </body>
    </html>
  );
}
