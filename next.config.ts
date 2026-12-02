import type { NextConfig } from "next";

/**
 * Site 100 % statique : `npm run build` génère le dossier `out/`, prêt pour Netlify
 * (ou n'importe quel hébergeur de fichiers). Aucun serveur, aucune fonction.
 * Les en-têtes de sécurité sont dans public/_headers (lus par Netlify).
 */
const nextConfig: NextConfig = {
  output: "export",
  // /aide → aide/index.html : fonctionne sur tous les hébergeurs statiques.
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  agentRules: false,
  reactStrictMode: true,
};

export default nextConfig;
