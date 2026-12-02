import { Clock, ExternalLink, EyeOff, Phone, Wallet } from "lucide-react";
import type { Helpline } from "@/lib/content";

/** Fiche complète d'un numéro : ce que c'est, pourquoi appeler, horaires, prix. */
export function HelplineCard({ line }: { line: Helpline }) {
  return (
    <article className="rounded-2xl bg-white p-6 ring-1 ring-trait sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
        <div>
          <h3 className="display-3">{line.name}</h3>
          <a href={line.href} className="phone-number mt-1 block text-[1.9rem] leading-tight text-prune hover:underline">
            {line.number}
          </a>
        </div>
        <a href={line.href} className="btn btn-call" aria-label={`${line.action} ${line.name} au ${line.number}`}>
          <Phone size={18} aria-hidden="true" />
          {line.action}
        </a>
      </div>

      <p className="mt-5 font-semibold">{line.what}</p>
      <p className="mt-2 text-gris">{line.when}</p>

      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.93rem]">
        <li className="inline-flex items-center gap-2">
          <Clock size={16} aria-hidden="true" className="text-gris" />
          {line.hours}
        </li>
        <li className="inline-flex items-center gap-2">
          <Wallet size={16} aria-hidden="true" className="text-gris" />
          {line.cost}
        </li>
        {line.anonymous && (
          <li className="inline-flex items-center gap-2">
            <EyeOff size={16} aria-hidden="true" className="text-gris" />
            Anonyme
          </li>
        )}
      </ul>

      {(line.who || line.online) && (
        <div className="mt-4 space-y-1.5 border-t border-trait pt-4 text-[0.93rem] text-gris">
          {line.who && <p>Qui répond : {line.who.charAt(0).toLowerCase() + line.who.slice(1)}.</p>}
          {line.online && (
            <p>
              <a href={line.online.url} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5">
                {line.online.label}
                <ExternalLink size={14} aria-hidden="true" />
                <span className="sr-only">(nouvel onglet)</span>
              </a>
            </p>
          )}
        </div>
      )}
    </article>
  );
}

/** Version compacte, pour l'encart « Besoin d'en parler ? ». */
export function HelplineRow({ line, tone = "light", stacked = false }: { line: Helpline; tone?: "light" | "dark"; stacked?: boolean }) {
  const dark = tone === "dark";
  return (
    <li className={`flex ${stacked ? "flex-col items-start gap-3" : "flex-wrap items-center justify-between gap-x-4 gap-y-3"} py-4 ${dark ? "border-white/12" : "border-trait"} border-b last:border-0`}>
      <div className="min-w-0">
        <p className="font-semibold leading-snug">{line.name}</p>
        <p className={`text-[0.88rem] ${dark ? "text-white/65" : "text-gris"}`}>{line.hours}</p>
      </div>
      <a
        href={line.href}
        className="phone-number inline-flex shrink-0 items-center gap-2 rounded-full bg-menthe px-4 py-2.5 text-[1.02rem] text-nuit transition hover:brightness-95"
        aria-label={`Appeler ${line.name} au ${line.number}`}
      >
        <Phone size={16} aria-hidden="true" />
        {line.number}
      </a>
    </li>
  );
}
