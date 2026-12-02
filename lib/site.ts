// Adresse publique du site (sitemap, partage sur les réseaux).
// Sur Netlify, la variable URL est fournie automatiquement pendant le build.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "http://localhost:3000").replace(/\/+$/, "");
export const SITE_NAME = "TKT";
export const SLOGAN = "T’inquiète, on est là.";
