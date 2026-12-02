import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, Phone, Scale } from "lucide-react";
import { HELPLINES, TOPICS, getTopic } from "@/lib/content";
import { HelplineCard, HelplineRow } from "@/components/helpline-card";
import { Video } from "@/components/video";

export const dynamicParams = false;

export function generateStaticParams() {
  return TOPICS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const topic = getTopic((await params).slug);
  if (!topic) return {};
  return {
    title: topic.title,
    description: `${topic.hook} Pourquoi on commence, ce que ça fait vraiment, et qui appeler.`,
  };
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const topic = getTopic((await params).slug);
  if (!topic) notFound();

  const lines = topic.helplines.map((k) => HELPLINES[k]);
  const main = lines[0];
  const index = TOPICS.findIndex((t) => t.slug === topic.slug);
  const next = TOPICS[(index + 1) % TOPICS.length];

  return (
    <article>
      {/* En-tête */}
      <header className="border-b border-trait bg-white">
        <div className="container-tkt pb-12 pt-8 sm:pb-16 sm:pt-10">
          <Link href="/sujets/" className="inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-gris hover:text-nuit">
            <ArrowLeft size={16} aria-hidden="true" />
            Tous les sujets
          </Link>
          <h1 className="display-1 mt-6 max-w-[14ch]">{topic.title}</h1>
          <p className="mt-5 max-w-[30ch] font-semiwide text-[1.35rem] font-semibold leading-snug text-prune sm:text-[1.6rem]">
            {topic.hook}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={main.href} className="btn btn-call" aria-label={`Appeler ${main.name} au ${main.number}`}>
              <Phone size={18} aria-hidden="true" />
              <span>Appeler le</span>
              <span className="phone-number">{main.number}</span>
            </a>
            <Link href="#qui-appeler" className="btn btn-outline">
              Qui appeler et pourquoi
            </Link>
          </div>
          <p className="mt-3 text-[0.93rem] text-gris">
            {main.name}, {main.hours.charAt(0).toLowerCase() + main.hours.slice(1)}. {main.cost}
            {main.anonymous ? ", anonyme." : "."}
          </p>
        </div>
      </header>

      <div className="container-tkt grid gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-16 lg:col-span-8">
          {/* C'est quoi */}
          <section aria-labelledby="quoi">
            <h2 id="quoi" className="display-2">
              C’est quoi ?
            </h2>
            <p className="mt-5 max-w-[62ch] text-[1.15rem] leading-relaxed">{topic.intro}</p>
            <div className="mt-6 flex gap-4 rounded-2xl bg-lilas-50 p-5 ring-1 ring-lilas sm:p-6">
              <Scale size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-prune" />
              <div>
                <h3 className="font-semibold">Ce que dit la loi</h3>
                <ul className="mt-2 space-y-1.5 text-[0.98rem]">
                  {topic.law.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Pourquoi on commence */}
          <section aria-labelledby="pourquoi">
            <h2 id="pourquoi" className="display-2">
              Pourquoi on commence
            </h2>
            <p className="mt-4 max-w-[60ch] text-gris">
              Ces raisons sont normales. Les connaître aide à repérer le moment où on te pousse, ou où tu te pousses toi-même.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {topic.why.map((w) => (
                <li key={w} className="rounded-full bg-white px-4 py-2 text-[0.98rem] font-medium ring-1 ring-trait">
                  {w}
                </li>
              ))}
            </ul>
          </section>

          {/* Ce que ça fait vraiment */}
          <section aria-labelledby="risques">
            <h2 id="risques" className="display-2">
              Pourquoi ne pas y entrer
            </h2>
            <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {topic.risks.map((r) => (
                <div key={r.title} className="border-t-[3px] border-nuit pt-4">
                  <h3 className="display-3">{r.title}</h3>
                  <p className="mt-2.5 text-gris">{r.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Idées reçues */}
          <section aria-labelledby="idees">
            <h2 id="idees" className="display-2">
              Ce qu’on entend, et la réalité
            </h2>
            <div className="mt-8 space-y-4">
              {topic.myths.map((m) => (
                <div key={m.heard} className="grid overflow-hidden rounded-2xl ring-1 ring-trait sm:grid-cols-2">
                  <div className="bg-white p-5 sm:p-6">
                    <p className="text-[0.88rem] font-semibold text-gris">On entend</p>
                    <p className="mt-1.5 font-semiwide text-[1.2rem] font-semibold leading-snug">« {m.heard} »</p>
                  </div>
                  <div className="on-dark bg-nuit p-5 text-white sm:p-6">
                    <p className="text-[0.88rem] font-semibold text-abricot">En vrai</p>
                    <p className="mt-1.5 text-[1.05rem] leading-snug">{m.real}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Vidéo */}
          {topic.video && (
            <section aria-labelledby="video">
              <h2 id="video" className="display-2">
                En vidéo
              </h2>
              <div className="mt-8">
                <Video video={topic.video} />
              </div>
            </section>
          )}

          {/* Bons réflexes */}
          {topic.reflexes && (
            <section aria-labelledby="reflexes" className="rounded-2xl bg-white p-6 ring-2 ring-signal/70 sm:p-8">
              <h2 id="reflexes" className="flex items-center gap-3 display-3 text-signal">
                <AlertTriangle size={24} aria-hidden="true" />
                {topic.reflexes.title}
              </h2>
              <ul className="mt-5 space-y-2.5">
                {topic.reflexes.items.map((r) => (
                  <li key={r} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                    {r}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="tel:15" className="btn btn-urgent">
                  <Phone size={18} aria-hidden="true" />
                  Appeler le 15
                </a>
                <a href="tel:112" className="btn btn-outline">
                  Appeler le 112
                </a>
              </div>
            </section>
          )}

          {/* Signes + qui appeler */}
          <section aria-labelledby="qui-appeler-titre" id="qui-appeler">
            <h2 id="qui-appeler-titre" className="display-2">
              Tu te reconnais ?
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {topic.signs.map((s) => (
                <li key={s} className="rounded-xl bg-white px-5 py-4 font-medium ring-1 ring-trait">
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-[60ch] text-[1.1rem]">
              Si une de ces phrases te parle, ou si tu t’inquiètes pour un pote, appelle. C’est fait pour ça, et tu n’as pas
              besoin de donner ton nom.
            </p>
            <div className="mt-8 space-y-4">
              {lines.map((line) => (
                <HelplineCard key={line.id} line={line} />
              ))}
            </div>
            <p className="mt-6 text-[0.98rem] text-gris">
              Tu préfères en parler en face à face ? Les consultations jeunes consommateurs (CJC) sont gratuites et
              confidentielles. Drogues Info Service peut te donner l’adresse la plus proche.{" "}
              <Link href="/numeros/" className="link">
                Voir tous les numéros
              </Link>
            </p>
          </section>

          {/* Sources */}
          <section aria-labelledby="sources" className="border-t border-trait pt-8">
            <h2 id="sources" className="text-[1rem] font-semibold">
              Sources
            </h2>
            <ul className="mt-3 space-y-1.5 text-[0.93rem]">
              {topic.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-gris underline underline-offset-2 hover:text-nuit">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Encart fixe, ordinateur uniquement */}
        <aside className="hidden lg:col-span-4 lg:block" aria-label="Besoin d’en parler ?">
          <div className="sticky top-24 rounded-2xl bg-white p-6 ring-1 ring-trait">
            <p className="display-3">Besoin d’en parler ?</p>
            <p className="mt-2 text-[0.95rem] text-gris">Pour toi ou pour un pote.</p>
            <ul className="mt-2">
              {lines.map((line) => (
                <HelplineRow key={line.id} line={line} stacked />
              ))}
            </ul>
            <p className="mt-4 border-t border-trait pt-4 text-[0.9rem] text-gris">
              Danger immédiat :{" "}
              <a href="tel:15" className="font-bold text-signal">
                15
              </a>{" "}
              ou{" "}
              <a href="tel:112" className="font-bold text-signal">
                112
              </a>
            </p>
          </div>
        </aside>
      </div>

      {/* Sujet suivant */}
      <nav aria-label="Sujet suivant" className="border-t border-trait bg-white">
        <Link href={`/sujets/${next.slug}/`} className="group container-tkt flex flex-wrap items-baseline justify-between gap-4 py-10">
          <span className="text-gris">Sujet suivant</span>
          <span className="display-2 group-hover:text-prune">{next.label}</span>
        </Link>
      </nav>
    </article>
  );
}
