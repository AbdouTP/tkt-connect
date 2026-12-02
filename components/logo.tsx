import Link from "next/link";

/**
 * Logo typographique : « tkt » en minuscules, comme on l'écrit dans un message,
 * avec une pastille abricot façon notification : quelqu'un est là.
 */
export function Wordmark({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span
      className={`relative inline-block font-wide leading-none tracking-[-0.045em] ${tone === "light" ? "text-white" : "text-nuit"} ${className}`}
      style={{ fontWeight: 880 }}
    >
      tkt
      <span
        aria-hidden="true"
        className="absolute rounded-full bg-abricot"
        style={{ width: "0.24em", height: "0.24em", top: "0.02em", right: "-0.2em" }}
      />
    </span>
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" className="group inline-flex items-baseline gap-2.5" aria-label="TKT, retour à l’accueil">
      <Wordmark className="text-[1.9rem]" tone={tone} />
    </Link>
  );
}
