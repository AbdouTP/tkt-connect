import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "À propos et confidentialité",
  description: "Ce qu’est TKT, d’où viennent ses informations, et comment tes données sont protégées.",
};

const SECTIONS = [
  {
    title: "TKT, c’est quoi ?",
    body: [
      "TKT (pour « t’inquiète ») est un site de prévention pour les 15-25 ans. Il explique simplement la puff, le tabac, le cannabis, le proto, l’alcool, les réseaux sociaux, les jeux vidéo et les jeux d’argent : pourquoi on commence, ce que ça fait vraiment, et qui appeler.",
      "Le ton est direct et sans jugement. Le but n’est pas de faire la morale, mais de te donner les vraies infos pour décider toi-même.",
    ],
  },
  {
    title: "Ce que TKT n’est pas",
    body: [
      "TKT n’est pas un service d’écoute ni une consultation. Personne ne te répond ici, et le site ne remplace pas l’avis d’un professionnel.",
      "Pour parler à quelqu’un, appelle l’un des numéros d’aide : ce sont des services officiels, gratuits ou au prix d’un appel.",
    ],
  },
  {
    title: "D’où viennent les infos ?",
    body: [
      "De sources officielles : Santé publique France et ses services d’aide (Drogues Info Service, Alcool Info Service, Tabac Info Service, Joueurs Info Service), Fil Santé Jeunes, l’association e-Enfance / 3018, service-public.fr, sante.fr, les agences régionales de santé et l’Organisation mondiale de la santé. Les sources sont listées en bas de chaque page.",
      "Aucun numéro, organisme ou chiffre n’est inventé. Les numéros et horaires ont été vérifiés en novembre 2026 ; en cas de doute, le site officiel du service fait foi.",
      "Les vidéos sont des vidéos officielles de prévention (Santé publique France, campagne Parlons Proto des ARS), hébergées sur YouTube.",
    ],
  },
  {
    title: "Tes données",
    body: [
      "Pas de compte, pas de formulaire, pas de publicité, pas de cookie, pas d’outil de mesure d’audience.",
      "Les vidéos ne se chargent que si tu cliques dessus, en mode « confidentialité renforcée » de YouTube (youtube-nocookie.com). Avant ton clic, aucune donnée n’est envoyée à YouTube.",
      "Comme pour tout site web, l’hébergeur peut conserver des journaux techniques pour des raisons de sécurité.",
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-trait bg-white">
        <div className="container-tkt pb-12 pt-14 sm:pt-20">
          <h1 className="display-1">À propos</h1>
          <p className="mt-5 max-w-[52ch] text-[1.15rem] text-gris">Les vraies infos, les bons contacts, et rien d’autre.</p>
        </div>
      </section>
      <div className="container-tkt py-14 sm:py-20">
        <div className="max-w-[44rem] space-y-14">
          {SECTIONS.map((s) => (
            <section key={s.title}>
              <h2 className="display-3">{s.title}</h2>
              <div className="mt-4 space-y-4 text-[1.05rem] text-nuit/85">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
          <p>
            <Link href="/numeros/" className="btn btn-primary">
              Voir les numéros d’aide
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
