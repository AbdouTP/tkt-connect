import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

/** Habillage commun : bandeau d'urgence, en-tête, pied de page. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-md focus:bg-nuit focus:px-4 focus:py-3 focus:text-white"
      >
        Aller au contenu
      </a>
      <div className="on-dark bg-nuit text-[0.86rem] text-white/85">
        <p className="container-tkt flex flex-wrap items-center gap-x-5 gap-y-1 py-2">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-signal" />
            Danger immédiat :{" "}
            <a href="tel:15" className="font-bold text-white underline-offset-2 hover:underline">
              15
            </a>
            ou
            <a href="tel:112" className="font-bold text-white underline-offset-2 hover:underline">
              112
            </a>
          </span>
          <span>
            Idées noires :{" "}
            <a href="tel:3114" className="font-bold text-white underline-offset-2 hover:underline">
              3114
            </a>
          </span>
        </p>
      </div>
      <SiteHeader />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
