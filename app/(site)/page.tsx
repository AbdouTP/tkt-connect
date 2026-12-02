import Link from "next/link";
import { HELPLINES, TOPICS } from "@/lib/content";
import { TopicGrid } from "@/components/topic-grid";
import { HelplineRow } from "@/components/helpline-card";

const HOME_LINES = [HELPLINES.filSanteJeunes, HELPLINES.droguesInfo, HELPLINES.tabacInfo, HELPLINES.joueursInfo];

export default function HomePage() {
  return (
    <>
      {/* Hero : les messages qu'on reçoit, et la réponse de TKT. */}
      <section className="on-dark overflow-hidden bg-prune text-white">
        <div className="container-tkt grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-8 lg:py-24">
          <div className="lg:col-span-7">
            <h1 className="display-1 max-w-[13ch]">Avant de dire oui, sache ce que ça fait vraiment.</h1>
            <p className="mt-7 max-w-[46ch] text-[1.15rem] leading-relaxed text-white/85 sm:text-[1.25rem]">
              Puff, clope, shit, proto, alcool, réseaux, jeux… Les vraies infos, sans leçon de morale. Et des gens à appeler,
              gratuitement, si ça part trop loin.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="#sujets" className="btn btn-light">
                Voir les sujets
              </Link>
              <Link href="/numeros/" className="btn btn-ghost-light">
                Parler à quelqu’un
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="sr-only">Ce qu’on entend souvent :</p>
            <ul className="mx-auto flex max-w-md flex-col gap-2.5 lg:mr-0">
              {TOPICS.map((t, i) => (
                <li key={t.slug} className="bubble" style={{ "--i": i } as React.CSSProperties}>
                  <Link
                    href={`/sujets/${t.slug}/`}
                    className="inline-block max-w-[90%] rounded-[1.3rem] rounded-bl-md bg-white px-4 py-2.5 text-[0.98rem] leading-snug text-nuit transition-colors hover:bg-lilas"
                  >
                    {t.pressure}
                  </Link>
                </li>
              ))}
              <li className="bubble flex justify-end" style={{ "--i": TOPICS.length + 1 } as React.CSSProperties}>
                <span className="inline-block rounded-[1.3rem] rounded-br-md bg-abricot px-4 py-2.5 text-[0.98rem] font-semibold leading-snug text-nuit">
                  Attends, je me renseigne d’abord.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Les sujets */}
      <section id="sujets" className="container-tkt py-16 sm:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="display-2">Les sujets</h2>
            <p className="mt-3 max-w-[50ch] text-[1.1rem] text-gris">
              Choisis-en un. En trois minutes, tu sais pourquoi on commence, ce que ça fait vraiment, et qui appeler.
            </p>
          </div>
        </div>
        <TopicGrid />
      </section>

      {/* Pourquoi maintenant */}
      <section className="border-y border-trait bg-white">
        <div className="container-tkt py-16 sm:py-20">
          <h2 className="display-2 max-w-[18ch]">Pourquoi on t’en parle maintenant</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            <div>
              <h3 className="display-3">Ton cerveau est encore en chantier.</h3>
              <p className="mt-3 text-gris">
                Il continue de se construire jusqu’à environ 25 ans. Plus on commence tôt, plus le risque de devenir
                dépendant est grand.
              </p>
            </div>
            <div>
              <h3 className="display-3">C’est toi que les marques visent.</h3>
              <p className="mt-3 text-gris">
                Goûts bonbon, influenceurs, pubs de paris pendant les matchs : beaucoup de choses sont pensées pour te donner
                envie de commencer.
              </p>
            </div>
            <div>
              <h3 className="display-3">Demander de l’aide, c’est normal.</h3>
              <p className="mt-3 text-gris">
                Les lignes d’écoute sont gratuites ou au prix d’un appel, souvent anonymes, et personne ne te juge. Tu peux
                aussi appeler pour un pote.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Parler à quelqu'un */}
      <section className="on-dark bg-nuit text-white">
        <div className="container-tkt grid gap-10 py-16 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display-2 max-w-[12ch]">Besoin d’en parler ? Appelle.</h2>
            <p className="mt-5 max-w-[42ch] text-[1.1rem] text-white/75">
              Pas besoin d’être « accro » pour appeler. Une question, un doute, un pote qui t’inquiète : ça suffit.
            </p>
            <Link href="/numeros/" className="btn btn-warm mt-8">
              Tous les numéros, et à quoi ils servent
            </Link>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7">
            {HOME_LINES.map((line) => (
              <HelplineRow key={line.id} line={line} tone="dark" />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
