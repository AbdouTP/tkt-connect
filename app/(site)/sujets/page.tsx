import type { Metadata } from "next";
import { TopicGrid } from "@/components/topic-grid";

export const metadata: Metadata = {
  title: "Les sujets",
  description: "Puff, réseaux sociaux, tabac, cannabis, proto, alcool, jeux vidéo, jeux d’argent : ce que ça fait vraiment et qui appeler.",
};

export default function TopicsPage() {
  return (
    <section className="container-tkt py-14 sm:py-20">
      <h1 className="display-1 max-w-[12ch]">Les sujets</h1>
      <p className="mt-5 mb-12 max-w-[52ch] text-[1.15rem] text-gris">
        Pour chaque sujet : pourquoi on commence, ce que ça fait vraiment, les idées reçues, et les numéros à appeler si tu
        en as besoin.
      </p>
      <TopicGrid headingLevel={2} />
    </section>
  );
}
