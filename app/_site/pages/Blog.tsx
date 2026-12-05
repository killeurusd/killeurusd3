import Link from "next/link";
import { Activity, BookOpen, Brain, ChevronRight, ShieldCheck, type LucideIcon } from "lucide-react";
import { type Article } from "../articles";
import { LinkButton, SectionHeading } from "../primitives";

const THUMBS: Record<string, { Icon: LucideIcon; glow: string; color: string }> = {
  Psychologie: { Icon: Brain, glow: "rgba(168,32,26,0.28)", color: "#A8201A" },
  Méthode: { Icon: Activity, glow: "rgba(201,162,39,0.22)", color: "#C9A227" },
  Rigueur: { Icon: ShieldCheck, glow: "rgba(228,228,231,0.12)", color: "#e4e4e7" },
};
const DEFAULT_THUMB = { Icon: BookOpen, glow: "rgba(122,15,15,0.2)", color: "#7A0F0F" };

const PRICE_ACTION = "/blog/mecanique-price-action-institutionnel";
const RISK = "/blog/gestion-du-risque-la-variable-que-tu-controles";
const ROUTINE = "/blog/routine-execution-impermeable";
const PSYCHOLOGY = "/blog/pourquoi-90-pourcent-des-traders-echouent";

const cardCopy: Partial<Record<string, { title: string; intro: string; excerpt: string; linkLabel: string }>> = {
  [RISK]: {
    title: "Gestion du risque : la seule variable que tu peux réellement encadrer",
    intro: "Tu ne contrôles ni la direction du marché, ni le résultat d'un trade isolé.",
    excerpt: "Découvre comment la gestion du risque en trading, le money management et le calcul de la taille de position permettent de mieux encadrer ton exposition financière.",
    linkLabel: "Comprendre la gestion du risque en trading",
  },
  [PSYCHOLOGY]: {
    title: "Psychologie du trading : pourquoi tant de traders échouent",
    intro: "Connaître une stratégie ne suffit pas toujours à savoir l'exécuter.",
    excerpt: "FOMO, overtrading, revenge trading : découvre les comportements qui peuvent compromettre tes décisions et les principes d'une exécution disciplinée.",
    linkLabel: "Comprendre la psychologie du trading",
  },
  [PRICE_ACTION]: {
    title: "La mécanique sous-jacente du Price Action institutionnel",
    intro: "Derrière les mouvements du prix se jouent des dynamiques d'offre, de demande et de liquidité.",
    excerpt: "Apprends à comprendre le Price Action, à identifier la structure du marché et à développer une lecture plus approfondie des graphiques.",
    linkLabel: "Découvrir le Price Action institutionnel",
  },
  [ROUTINE]: {
    title: "Structurer une routine d'exécution imperméable",
    intro: "La différence entre un trader méthodique et un trader erratique ne tient pas toujours à sa stratégie.",
    excerpt: "Découvre comment construire un plan de trading, structurer ta routine et utiliser un journal de trading pour analyser tes décisions.",
    linkLabel: "Construire ton plan et ta routine de trading",
  },
};

const pillars = [
  {
    title: "Comprendre le prix",
    description: "Apprends à lire un graphique de trading, à reconnaître la structure du marché et à comprendre les réactions du prix.",
    linkLabel: "Approfondir le Price Action",
    href: PRICE_ACTION,
  },
  {
    title: "Encadrer ton risque",
    description: "Assimile les principes du money management, du stop loss et du dimensionnement des positions avant d'exposer ton capital.",
    linkLabel: "Découvrir les principes de gestion du risque",
    href: RISK,
  },
  {
    title: "Construire ton processus",
    description: "Définis un plan de trading, entraîne-toi sur un compte démo et utilise un journal pour mesurer la qualité de ton exécution.",
    linkLabel: "Structurer ta routine de trading",
    href: ROUTINE,
  },
  {
    title: "Développer ta discipline",
    description: "Apprends à reconnaître les biais psychologiques qui influencent tes décisions et à identifier les comportements impulsifs.",
    linkLabel: "Comprendre la psychologie du trader",
    href: PSYCHOLOGY,
  },
];

export default function Blog({ articles }: { articles: Article[] }) {
  const cards = articles.map((article) => {
    const href = `/blog/${article.slug}`;
    return { ...article, ...cardCopy[href], href };
  });

  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Apprendre le trading. Comprendre le marché.",
    url: "https://www.killeurusd.com/blog",
    inLanguage: "fr",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: cards.map(({ href, title }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: title,
        url: `https://www.killeurusd.com${href}`,
      })),
    },
  };

  return (
    <div className="pt-32 pb-24 max-w-6xl mx-auto px-6 min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection).replace(/</g, "\\u003c") }} />
      <SectionHeading as="h1" subtitle="Ressources pédagogiques" title="Apprendre le trading. Comprendre le marché." />

      <section className="mx-auto max-w-3xl text-center">
        <h2 className="mb-5 text-2xl font-bold text-white">Analyses &amp; Théorie</h2>
        <div className="space-y-4 leading-relaxed text-zinc-400">
          <p>Le trading ne s&apos;apprend pas en accumulant des stratégies, des indicateurs ou des signaux.</p>
          <p>Il s&apos;apprend en comprenant les mécanismes du marché, en construisant un processus d&apos;analyse cohérent et en développant une discipline d&apos;exécution.</p>
          <p>Que tu sois débutant en trading ou déjà expérimenté, découvre nos ressources pédagogiques consacrées au Price Action, à l&apos;analyse technique, à la gestion du risque et à la psychologie du trading.</p>
          <p className="font-medium text-white">Des connaissances concrètes. Une approche structurée. Aucune promesse de richesse facile.</p>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold text-white mb-8">Nos derniers articles</h2>
        <div data-reveal-stagger className="grid md:grid-cols-3 gap-8">
          {cards.map((article) => {
            const { Icon, glow, color } = THUMBS[article.category] ?? DEFAULT_THUMB;
            return (
              <Link key={article.slug} href={article.href} aria-labelledby={`article-${article.slug}`} className="card-rise bg-[#111114] border border-zinc-800 rounded-sm overflow-hidden flex flex-col group cursor-pointer hover:border-zinc-700">
                <div
                  className="aspect-[16/9] relative overflow-hidden flex items-center justify-center"
                  style={article.cover ? undefined : { background: `radial-gradient(circle at 50% 38%, ${glow}, #0B0B0D 72%)` }}
                >
                  {article.cover ? (
                    <img src={article.cover} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <>
                      <Icon aria-hidden className="w-12 h-12 transition-transform duration-500 group-hover:scale-110" style={{ color }} strokeWidth={1.5} />
                      <span aria-hidden className="absolute bottom-2 right-3 text-[10px] font-black uppercase tracking-[0.25em] text-white/15">{article.category}</span>
                    </>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A227] bg-[#C9A227]/10 px-2 py-1">{article.category}</span>
                    <span className="text-xs text-zinc-400">{article.readTime} de lecture</span>
                  </div>
                  <h3 id={`article-${article.slug}`} className="text-lg font-bold text-white mb-3 group-hover:text-[#C9A227] transition-colors">{article.title}</h3>
                  <div className="space-y-2 mb-4 text-sm text-zinc-400 leading-relaxed">
                    {article.intro && <p>{article.intro}</p>}
                    <p>{article.excerpt}</p>
                  </div>
                  <div className="mt-auto flex flex-wrap justify-between items-center gap-2 text-zinc-400 text-xs font-medium border-t border-zinc-800/50 pt-4">
                    <time dateTime={article.date || undefined}>{article.dateLabel}</time>
                    <span className="flex items-center uppercase tracking-wider font-bold group-hover:text-white transition-colors">
                      {article.linkLabel ?? "Lire l’article"} <ChevronRight aria-hidden className="w-4 h-4 ml-1 shrink-0" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-24">
        <SectionHeading subtitle="Les fondamentaux" title="Par où commencer pour apprendre le trading ?" />
        <div className="mx-auto max-w-3xl space-y-4 leading-relaxed text-zinc-400">
          <p>Si tu débutes, ne cherche pas immédiatement à savoir quelle position prendre.</p>
          <p>Commence par comprendre comment fonctionne le marché.</p>
          <p>Le trading consiste à acheter ou vendre des actifs financiers dans le but de tirer parti des variations de leur prix, avec un risque de perte en capital.</p>
          <p>Avant d&apos;apprendre comment trader sur le Forex, les indices ou d&apos;autres marchés financiers, construis des bases solides.</p>
        </div>
        <div data-reveal-stagger className="my-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ title, description, href, linkLabel }) => (
            <article key={href} className="card-rise flex flex-col bg-[#111114] border border-zinc-800 rounded-sm p-6">
              <h3 className="text-lg font-bold text-white mb-3">{title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-4">{description}</p>
              <Link href={href} className="mt-auto text-sm font-bold text-[#C9A227] underline underline-offset-4 hover:text-white">{linkLabel}</Link>
            </article>
          ))}
        </div>
        <div className="mx-auto max-w-3xl space-y-4 leading-relaxed text-zinc-400">
          <p>L&apos;objectif n&apos;est pas d&apos;apprendre à prédire chaque mouvement du marché.</p>
          <p>C&apos;est d&apos;apprendre à prendre des décisions structurées dans un environnement incertain.</p>
        </div>
      </section>

      <section className="mt-24 border-t border-zinc-800 pt-16 text-center">
        <SectionHeading subtitle="Aller plus loin" title="La connaissance ne remplace pas l’exécution." />
        <div className="mx-auto max-w-3xl space-y-4 leading-relaxed text-zinc-400">
          <p>Lire des articles peut t&apos;aider à comprendre le marché.</p>
          <p>Mais identifier tes propres erreurs, corriger tes habitudes et construire une méthode cohérente demande également de la pratique.</p>
          <p>Le programme KILLEURUSD associe une formation en trading, des outils pédagogiques et un coaching trading individuel chaque semaine pendant trois mois.</p>
          <p>Un cadre conçu pour t&apos;aider à passer de la compréhension théorique à une pratique plus structurée.</p>
        </div>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <LinkButton href="/#programme">Découvrir la méthode et l&apos;accompagnement KILLEURUSD</LinkButton>
          <LinkButton href="/vision" variant="outline">En savoir plus sur notre philosophie</LinkButton>
        </div>
      </section>
    </div>
  );
}
