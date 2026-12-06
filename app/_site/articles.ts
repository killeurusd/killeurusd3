import { priceActionArticle } from "./price-action-article";
import { riskManagementArticle } from "./risk-management-article";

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
  {
    slug: "routine-execution-impermeable",
    title: "Structurer une routine d'exécution imperméable",
    category: "Rigueur",
    date: "2023-09-15",
    dateLabel: "15 septembre 2023",
    readTime: "6 min",
    excerpt:
      "La différence entre un trader régulier et un trader erratique tient rarement à la stratégie. Elle tient à la routine qui l'entoure.",
    metaTitle: "Structurer une routine d'exécution imperméable | KILLEURUSD",
    metaDescription:
      "Pré-marché, exécution, post-marché : construire une routine de trading répétable qui neutralise l'émotion et rend tes résultats mesurables.",
    blocks: [
      { t: "lead", text: "On fantasme la stratégie. On néglige la routine. Pourtant, deux traders avec la même méthode obtiennent des résultats opposés : l'un a un processus, l'autre improvise. Une routine imperméable, c'est ce qui empêche l'émotion de prendre le volant au pire moment." },
      { t: "h2", text: "Avant le marché : la thèse écrite" },
      { t: "p", text: "Une session commence loin du bouton « acheter ». Elle commence par une thèse écrite : quel est le contexte, quels niveaux comptent, quels scénarios j'accepte de trader et lesquels je refuse. Ce qui n'est pas écrit n'existe pas. Une thèse couchée sur le papier devient un filtre : si une opportunité n'y entre pas, elle n'est pas tradée. Point." },
      { t: "h2", text: "Pendant le marché : exécuter, pas décider" },
      { t: "p", text: "Le moment de l'exécution n'est pas celui de la réflexion. Si tu réfléchis encore quand le prix arrive sur ton niveau, tu as déjà perdu. Le travail de décision a été fait avant. Pendant, tu te contentes d'exécuter un plan : entrée définie, stop défini, taille définie, objectif défini. L'émotion ne disparaît pas, mais elle n'a plus de prise sur des paramètres déjà verrouillés." },
      { t: "quote", text: "La discipline, ce n'est pas se forcer dans l'instant. C'est avoir tellement bien préparé l'instant qu'il ne reste rien à forcer." },
      { t: "h2", text: "Après le marché : le journal qui te corrige" },
      { t: "p", text: "Sans journal, tu répètes tes erreurs sans même les voir. Après chaque session : ce que j'ai prévu, ce que j'ai fait, l'écart entre les deux, et pourquoi. Le journal ne sert pas à compter l'argent ; il sert à mesurer la fidélité à ton plan. Un trade perdant exécuté parfaitement est un bon trade. Un trade gagnant pris hors plan est une mauvaise habitude qui te coûtera cher plus tard." },
      { t: "h2", text: "L'imperméabilité vient de la répétition" },
      { t: "p", text: "Une routine ne devient imperméable que par la répétition, jusqu'à ce qu'elle ne demande plus de volonté. C'est précisément le rôle d'un accompagnement : auditer ta routine semaine après semaine, repérer la fissure avant qu'elle ne devienne une fuite, et installer le réflexe à la place de l'impulsion." },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
