import type { Metadata } from "next";
import { SiteChrome } from "@/components/site-chrome";
import { NotFoundContent } from "@/components/not-found-content";

export const metadata: Metadata = { title: "Page introuvable", robots: { index: false } };

export default function NotFound() {
  return (
    <SiteChrome>
      <NotFoundContent />
    </SiteChrome>
  );
}
