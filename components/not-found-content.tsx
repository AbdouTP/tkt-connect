import Link from "next/link";

export function NotFoundContent() {
  return (
    <section className="container-tkt py-24 sm:py-32">
      <p className="phone-number text-[1rem] text-gris">Erreur 404</p>
      <h1 className="display-2 mt-3 max-w-[16ch]">Cette page n’existe pas, ou plus.</h1>
      <p className="mt-5 max-w-[50ch] text-[1.1rem] text-gris">Pas de panique, tkt. Reviens à l’accueil ou choisis un sujet.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Retour à l’accueil
        </Link>
        <Link href="/sujets/" className="btn btn-outline">
          Les sujets
        </Link>
        <Link href="/numeros/" className="btn btn-outline">
          Numéros d’aide
        </Link>
      </div>
    </section>
  );
}
