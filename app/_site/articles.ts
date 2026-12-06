import { priceActionArticle } from "./price-action-article";
import { riskManagementArticle } from "./risk-management-article";
import { routineArticle } from "./routine-article";

// Source unique des articles de blog : alimente la liste (/blog), les pages
// d'article (/blog/[slug]), le sitemap et le JSON-LD BlogPosting (SEO/GEO).

export type Block =
  | { t: "lead"; text: string }
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "list"; items: string[] }
  | { t: "links"; items: ArticleLink[] }
  | { t: "linkedParagraph"; before: string; link: ArticleLink; after: string }
  | { t: "table"; label: string; headers: string[]; rows: string[][] }
  | { t: "calculator"; kind: "position" | "drawdown" }
  | { t: "timeline"; steps: { title: string; phase: string; duration: string; items: string[] }[] }
  | { t: "checklist"; groups: { title: string; items: string[] }[] }
  | { t: "faq"; items: { q: string; a: string }[] }
  | { t: "quote"; text: string }
  // Image / graphique au milieu de l'article (src = chemin dans /public ou URL).
  | { t: "image"; src: string; alt?: string; caption?: string; width?: number; height?: number };

type ArticleLink = { href: string; label: string };

export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string; // ISO (pour <time> + JSON-LD)
  dateLabel: string; // affichage FR
  readTime: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  cover?: string; // image de couverture (chemin /public ou URL)
  blocks: Block[];
  author?: { name: string; href: string };
  cta?: { title: string; paragraphs: (string | { items: string[] })[]; links: ArticleLink[]; back: ArticleLink };
};

export const AUTHOR = 'RAYANE "RAYSS"';

export const articles: Article[] = [
  riskManagementArticle,
  {
    slug: "pourquoi-90-pourcent-des-traders-echouent",
    title: "Pourquoi 90% des traders échouent et comment intégrer le décile supérieur",
    category: "Psychologie",
    date: "2023-10-12",
    dateLabel: "12 octobre 2023",
    readTime: "5 min",
    excerpt:
      "L'échec en trading n'est presque jamais un problème d'analyse. C'est un échec systématique d'exécution. Décryptage.",
    metaTitle: "Pourquoi 90% des traders échouent | KILLEURUSD",
    metaDescription:
      "Analyse psychologique et technique sur les raisons de l'échec en trading et comment inverser la tendance par la discipline d'exécution.",
    blocks: [
      { t: "lead", text: "Le chiffre fait peur, mais il est factuel. Sur les marchés financiers, l'immense majorité des spéculateurs particuliers détruit son capital. Contrairement à la croyance populaire, ce n'est pas dû à un « algorithme truqué ». C'est un échec systématique d'exécution." },
      { t: "h2", text: "Le mythe de l'indicateur miracle" },
      { t: "p", text: "L'erreur cardinale réside dans la quête d'infaillibilité. Un indicateur prédictif parfait n'existe pas. Le marché évolue par définition dans un spectre probabiliste. Un opérateur aguerri intègre la perte comme un frais de fonctionnement inhérent à son activité. L'amateur la redoute, la fuit, et finit par s'exposer à un risque systémique." },
      { t: "quote", text: "L'amateur est obsédé par l'entrée. L'expert est obsédé par l'exposition de son capital." },
      { t: "h2", text: "Le comportement stochastique" },
      { t: "p", text: "L'absence de règles d'engagement strictes transforme l'analyse en jeu de hasard. Entrer sous le coup d'une impulsion haussière, clôturer par aversion au risque : l'action est pilotée par les émotions au lieu d'être régie par des données. La frontière entre la rentabilité et la ruine se situe exactement ici, dans la capacité à respecter un protocole." },
      { t: "h2", text: "Comment rejoindre le décile supérieur" },
      { t: "p", text: "Le top 10 % ne possède pas un setup secret. Il possède un processus : une thèse de marché écrite avant l'ouverture, une invalidation définie avant l'entrée, une taille de position calculée sur le risque et non sur l'envie, et un journal qui transforme chaque trade en donnée. La régularité n'est pas un talent, c'est la conséquence mécanique d'un cadre que l'on refuse de trahir, surtout les jours où l'on en a le moins envie." },
    ],
  },
  priceActionArticle,
  routineArticle,
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
