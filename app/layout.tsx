import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Avocat pénal Paris — Cabinet Krief | Maître Acher Krief",
  description:
    "Cabinet Krief, avocat en droit pénal à Paris 8. Maître Acher Krief intervient en urgence : garde à vue, comparution immédiate, convocation police. Appelez le 06.52.42.43.78.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.cabinet-krief.fr",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${playfair.variable} ${dmSans.variable}`}>{children}</body>
    </html>
  );
}
