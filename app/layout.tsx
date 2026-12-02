import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "TKT — T’inquiète, on est là.",
    template: "%s | TKT",
  },
  description:
    "Puff, tabac, cannabis, proto, alcool, réseaux sociaux, jeux vidéo, jeux d’argent : les vraies infos pour les 15-25 ans, sans leçon de morale, et les numéros à appeler si besoin.",
  applicationName: "TKT",
  authors: [{ name: "ZenoDEV" }],
  creator: "ZenoDEV",
  keywords: ["prévention", "addiction", "jeunes", "puff", "vape", "tabac", "cannabis", "protoxyde d’azote", "alcool", "réseaux sociaux", "jeux vidéo", "paris sportifs", "aide", "écoute"],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "TKT",
    title: "TKT — T’inquiète, on est là.",
    description: "Avant de dire oui, sache ce que ça fait vraiment. Les vraies infos et les bons numéros, sans jugement.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "TKT — T’inquiète, on est là." }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#612577",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
