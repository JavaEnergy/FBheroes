import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.fbheroes.com"),
  title: "F&B Heroes – Beratung für Gastronomie und Hotellerie",
  description:
    "Beratung für wirtschaftliche F&B-Konzepte in Gastronomie, Hotellerie, Gemeinschaftsverpflegung und Projektentwicklung.",
  openGraph: {
    title: "F&B Heroes – Food & Beverage, das sich rechnet.",
    description:
      "Wir entwickeln wirtschaftliche F&B-Betriebe, Konzepte und Flächennutzungen.",
    locale: "de_DE",
    type: "website",
    url: "/",
    siteName: "F&B Heroes",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" data-scroll-behavior="smooth">
      <body className={plusJakartaSans.variable}>{children}</body>
    </html>
  );
}
