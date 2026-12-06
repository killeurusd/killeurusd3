import { priceActionArticle } from "./price-action-article";
import { riskManagementArticle } from "./risk-management-article";
import { routineArticle } from "./routine-article";
import { tradingPsychologyArticle } from "./trading-psychology-article";
import { beginnerTradingGuide } from "./beginner-trading-guide";
import { beginnerForexGuide } from "./beginner-forex-guide";
import { technicalAnalysisGuide } from "./technical-analysis-guide";

// Source unique des articles de blog : alimente la liste (/blog), les pages
// d'article (/blog/[slug]), le sitemap et le JSON-LD BlogPosting (SEO/GEO).

export type Block =
  | { t: "lead"; text: string }
  | { t: "p"; text: string }
  | { t: "h2"; text: string; id?: string }
  | { t: "h3"; text: string }
  | { t: "list"; items: string[] }
  | { t: "links"; items: ArticleLink[] }
  | { t: "linkedParagraph"; before: string; link: ArticleLink; after: string }
  | { t: "table"; label: string; headers: string[]; rows: string[][] }
  | { t: "calculator"; kind: "position" | "drawdown" | "pips" | "spread" }
  | { t: "timeline"; steps: { title: string; phase: string; duration: string; items: string[] }[] }
  | { t: "checklist"; groups: { title: string; items: string[] }[] }
  | { t: "assessment"; groups: { title: string; items: string[]; reflection: string }[] }
  | { t: "comparison"; columns: { title: string; items: string[] }[] }
  | { t: "toc"; items: ArticleLink[] }
  | { t: "guideCards"; label: string; items: { title: string; href?: string }[] }
  | { t: "gallery"; label: string; items: { src: string; title: string; caption: string }[] }
  | { t: "technicalExercise"; kind: "candle" | "quiz" }
  | { t: "learningPlan"; weeks: { title: string; items: string[] }[] }
  | { t: "download"; link: ArticleLink; paragraphs: string[]; items: string[] }
  | { t: "faq"; items: { q: string; a: string }[]; idPrefix?: string }
  | { t: "quote"; text: string }
  // Image / graphique au milieu de l'article (src = chemin dans /public ou URL).
  | { t: "image"; src: string; alt?: string; caption?: string; width?: number; height?: number };

type ArticleLink = { href: string; label: string };

export type Article = {
  slug: string;
  title: string;
  category: string;
  categoryLabel?: string;
  date: string; // ISO (pour <time> + JSON-LD)
  dateLabel: string; // affichage FR
  readTime: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  cover?: string; // image de couverture (chemin /public ou URL)
  blocks: Block[];
  author?: { name: string; href: string };
  cta?: { title: string; paragraphs: (string | { items: string[] })[]; links: ArticleLink[]; back?: ArticleLink };
  afterCta?: Block[];
};

export const AUTHOR = 'RAYANE "RAYSS"';

export const articles: Article[] = [
  beginnerTradingGuide,
  beginnerForexGuide,
  technicalAnalysisGuide,
  riskManagementArticle,
  tradingPsychologyArticle,
  priceActionArticle,
  routineArticle,
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
