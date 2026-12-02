import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { EMERGENCY, HELPLINES, HELPLINE_GROUPS } from "@/lib/content";
import { HelplineCard } from "@/components/helpline-card";

export const metadata: Metadata = {
  title: "Numéros d’aide",
  description:
    "Les numéros gratuits ou au prix d’un appel pour parler d’alcool, de tabac, de cannabis, de proto, de jeux ou de harcèlement. Ce que fait chaque service et quand l’appeler.",
};

export default function NumbersPage() {
  return (
    <>
      <section className="border-b border-trait bg-white">
        <div className="container-tkt pb-12 pt-14 sm:pb-16 sm:pt-20">
          <h1 className="display-1 max-w-[14ch]">Appeler, c’est pas la honte. C’est malin.</h1>
          <p className="mt-6 max-w-[56ch] text-[1.15rem] text-gris">
            Derrière chaque numéro, il y a des pros formés pour écouter, sans juger. Tu peux appeler pour une simple question,
            parce que tu doutes, ou pour un pote qui t’inquiète.
          </p>
          <ul className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
            <li className="rounded-xl bg-brume px-5 py-4">
              <p className="font-semibold">Pas besoin de ton nom</p>
              <p className="mt-1 text-[0.93rem] text-gris">La plupart des lignes sont anonymes.</p>
            </li>
            <li className="rounded-xl bg-brume px-5 py-4">
              <p className="font-semibold">Pas besoin d’être accro</p>
              <p className="mt-1 text-[0.93rem] text-gris">Une question ou un doute suffit.</p>
            </li>
            <li className="rounded-xl bg-brume px-5 py-4">
              <p className="font-semibold">Pour toi ou un proche</p>
              <p className="mt-1 text-[0.93rem] text-gris">L’entourage aussi peut appeler.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* Urgences */}
      <section id="urgence" aria-labelledby="urgence-titre" className="on-dark bg-signal text-white">
        <div className="container-tkt py-12 sm:py-14">
          <h2 id="urgence-titre" className="display-2">
            En cas d’urgence
          </h2>
          <p className="mt-3 max-w-[56ch] text-white/90">Ces numéros sont gratuits et répondent jour et nuit.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EMERGENCY.map((k) => {
              const line = HELPLINES[k];
              return (
                <li key={line.id}>
                  <a
                    href={line.href}
                    className="flex h-full flex-col gap-3 rounded-2xl bg-white p-5 text-nuit transition hover:bg-brume"
                    aria-label={`${line.action} : ${line.name}`}
                  >
                    <span className="phone-number text-[2.3rem] leading-none text-signal">{line.number}</span>
                    <span>
                      <span className="block font-semibold leading-snug">{line.name}</span>
                      <span className="mt-1 block text-[0.92rem] leading-snug text-gris">{line.when}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Lignes d'écoute */}
      <div className="container-tkt space-y-16 py-14 sm:py-20">
        {HELPLINE_GROUPS.map((group, i) => (
          <section key={group.title} aria-labelledby={`groupe-${i}`}>
            <h2 id={`groupe-${i}`} className="display-2">
              {group.title}
            </h2>
            <p className="mt-3 max-w-[56ch] text-[1.08rem] text-gris">{group.intro}</p>
            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              {group.keys.map((k) => (
                <HelplineCard key={k} line={HELPLINES[k]} />
              ))}
            </div>
          </section>
        ))}

        <section aria-labelledby="cjc" className="rounded-2xl bg-prune p-7 text-white on-dark sm:p-10">
          <h2 id="cjc" className="display-2 max-w-[18ch]">
            Rencontrer quelqu’un en vrai
          </h2>
          <p className="mt-4 max-w-[60ch] text-[1.08rem] text-white/85">
            Les consultations jeunes consommateurs (CJC) accueillent les jeunes pour parler d’alcool, de cannabis, de proto,
            d’écrans, de jeux… C’est gratuit et confidentiel, et tu peux y aller seul. Pour trouver la plus proche, appelle
            Drogues Info Service ou cherche dans leur annuaire.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={HELPLINES.droguesInfo.href} className="btn btn-light">
              <Phone size={18} aria-hidden="true" />
              <span className="phone-number">{HELPLINES.droguesInfo.number}</span>
            </a>
            <a href="https://www.drogues-info-service.fr" target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
              Ouvrir drogues-info-service.fr
            </a>
          </div>
        </section>

        <p className="text-[0.93rem] text-gris">
          Numéros et horaires vérifiés sur les sites officiels en novembre 2026. Ils peuvent changer : en cas de doute, le site
          du service fait foi.
        </p>
      </div>
    </>
  );
}
