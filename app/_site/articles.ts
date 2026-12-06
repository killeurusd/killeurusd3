import { priceActionArticle } from "./price-action-article";
import { riskManagementArticle } from "./risk-management-article";
import { routineArticle } from "./routine-article";
import { tradingPsychologyArticle } from "./trading-psychology-article";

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
  | { t: "assessment"; groups: { title: string; items: string[]; reflection: string }[] }
  | { t: "comparison"; columns: { title: string; items: string[] }[] }
  | { t: "faq"; items: { q: string; a: string }[]; idPrefix?: string }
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
  tradingPsychologyArticle,
  priceActionArticle,
  routineArticle,
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
