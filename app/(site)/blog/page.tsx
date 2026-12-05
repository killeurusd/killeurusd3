import type { Metadata } from "next";
import Blog from "../../_site/pages/Blog";
import { getArticles } from "../../_site/articles-source";

// ISR : régénère la liste toutes les 60 s (nouveaux articles de la feuille).
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog Trading : Apprendre, Analyser et Progresser | KILLEURUSD",
  description:
    "Apprends le trading avec les articles KILLEURUSD : Price Action, analyse technique, gestion du risque, plan de trading et psychologie du trader.",
  alternates: { canonical: "/blog" },
  robots: { index: true, follow: true },
};

export default async function Page() {
  const articles = await getArticles("fr");
  return <Blog articles={articles} />;
}
