import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TOPICS } from "@/lib/content";

/** Les 8 sujets, en grandes tuiles typographiques. */
export function TopicGrid({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {TOPICS.map((t) => (
        <li key={t.slug}>
          <Link
            href={`/sujets/${t.slug}/`}
            className="group flex h-full flex-col justify-between gap-3 sm:min-h-44 sm:gap-6 rounded-2xl bg-white p-6 ring-1 ring-trait transition-colors duration-200 hover:bg-prune hover:text-white hover:ring-prune"
          >
            <div className="flex items-start justify-between gap-3">
              <Heading className="font-wide text-[1.55rem] font-[820] leading-none tracking-[-0.02em]">{t.label}</Heading>
              <ArrowUpRight
                size={22}
                aria-hidden="true"
                className="shrink-0 text-gris transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
              />
            </div>
            <p className="text-[0.98rem] leading-snug text-gris group-hover:text-white/85">{t.hook}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
