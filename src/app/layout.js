import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Bruno Belorgey — Développeur Freelance Full Stack JavaScript",
  description:
    "Développeur Freelance Full Stack JavaScript (Angular · Node.js · React). 7 ans en production, 12 APIs intégrées, IA augmenté Claude Code. Disponible maintenant, full remote.",
  openGraph: {
    title: "Bruno Belorgey — Développeur Freelance Full Stack JavaScript",
    description:
      "Disponible maintenant · 7 ans en production · 12 APIs intégrées · 300 contrats/mois. Full remote.",
    locale: "fr_FR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
