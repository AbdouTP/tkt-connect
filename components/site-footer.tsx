import Link from "next/link";
import { TOPICS } from "@/lib/content";
import { Wordmark } from "./logo";

export function SiteFooter() {
  return (
    <footer className="on-dark mt-auto bg-nuit text-white">
      <div className="container-tkt grid gap-12 pb-10 pt-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Wordmark tone="light" className="text-[2.6rem]" />
          <p className="mt-5 max-w-sm font-semiwide text-[1.3rem] font-bold leading-tight">T’inquiète, on est là.</p>
          <p className="mt-4 max-w-sm text-[0.95rem] text-white/65">
            TKT informe et oriente. Ce n’est pas un service d’écoute et ça ne remplace pas l’avis d’un professionnel. Pour
            parler à quelqu’un, appelle l’un des{" "}
            <Link href="/numeros/" className="text-white underline underline-offset-2">
              numéros d’aide
            </Link>
            .
          </p>
        </div>

        <nav aria-label="Les sujets" className="md:col-span-4">
          <h2 className="text-[0.9rem] font-semibold text-white/55">Les sujets</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-[0.95rem]">
            {TOPICS.map((t) => (
              <li key={t.slug}>
                <Link href={`/sujets/${t.slug}/`} className="text-white/85 hover:text-white hover:underline">
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Liens utiles" className="md:col-span-3">
          <h2 className="text-[0.9rem] font-semibold text-white/55">TKT</h2>
          <ul className="mt-3 space-y-2 text-[0.95rem]">
            <li>
              <Link href="/numeros/" className="text-white/85 hover:text-white hover:underline">
                Numéros d’aide
              </Link>
            </li>
            <li>
              <Link href="/numeros/#urgence" className="text-white/85 hover:text-white hover:underline">
                Urgences
              </Link>
            </li>
            <li>
              <Link href="/a-propos/" className="text-white/85 hover:text-white hover:underline">
                À propos et confidentialité
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container-tkt flex flex-col gap-2 py-5 text-[0.8rem] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>Aucun compte, aucune pub, aucun traceur. Numéros vérifiés sur les sites officiels en novembre 2026.</p>
          <p className="text-white/50">
            Développé par <span className="text-white/70">ZenoDEV</span>, avec l’aide et le soutien d’
            <span className="text-white/70">AMS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
