import { Inter, Syne } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: "Bruno Belorgey — Développeur Full Stack JS · ESS & Civic Tech",
  description:
    "Développeur Freelance Full Stack JavaScript (Angular · Node.js · React). 7 ans en production, 12 APIs intégrées, IA augmenté Claude Code. Missions ESS, civic tech, collectivités. Full remote.",
  openGraph: {
    title: "Bruno Belorgey — Développeur Full Stack JS · ESS & Civic Tech",
    description:
      "Disponible maintenant · 7 ans en production · 12 APIs intégrées · Missions ESS, civic tech, collectivités. Full remote.",
    locale: "fr_FR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${inter.variable} ${syne.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
