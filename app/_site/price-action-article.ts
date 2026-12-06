import type { Article, Block } from "./articles";

const blocks: Block[] = [
  { t: "lead", text: "Le Price Action en trading est devenu un mot-valise." },
  { t: "p", text: "Pour la plupart, il se résume à reconnaître trois bougies, tracer quelques niveaux et attendre une configuration graphique." },
  { t: "p", text: "Pour un acteur institutionnel, les problématiques sont différentes : comprendre où se trouve la liquidité, comment les ordres interagissent et dans quelles conditions une position peut être exécutée." },
  { t: "p", text: "Comprendre le Price Action, ce n'est pas simplement observer ce que fait le prix." },
  { t: "p", text: "C'est chercher à comprendre les mécanismes qui expliquent ses mouvements." },
  { t: "h2", text: "Le Price Action en trading, c'est quoi ?" },
  { t: "p", text: "Le Price Action est une approche d'analyse technique qui repose principalement sur l'observation directe des mouvements du prix." },
  { t: "p", text: "Contrairement aux méthodes centrées sur l'accumulation d'indicateurs techniques, cette approche privilégie l'étude de la structure du marché, des zones de réaction, de la liquidité et des dynamiques d'offre et de demande." },
  { t: "p", text: "Dans notre approche, le Price Action repose notamment sur quatre éléments :" },
  { t: "list", items: [
    "La structure du marché.",
    "Les zones de liquidité.",
    "Les dynamiques d'offre et de demande.",
    "Les déséquilibres du prix."
  ] },
  { t: "p", text: "L'objectif n'est pas de prédire chaque mouvement." },
  { t: "p", text: "Il est de construire une lecture cohérente du marché dans un environnement fondamentalement incertain." },
  { t: "h2", text: "Le marché est une enchère, pas un graphique." },
  { t: "p", text: "Avant d'être une courbe, le marché est un mécanisme d'enchères continu : des ordres d'achat et de vente qui se rencontrent." },
  { t: "p", text: "Un prix monte non pas simplement parce qu'une figure est considérée comme haussière, mais notamment parce que les ordres acheteurs absorbent la liquidité vendeuse disponible à certains niveaux." },
  { t: "p", text: "À l'inverse, une pression vendeuse peut entraîner une baisse lorsque la liquidité acheteuse disponible ne suffit plus à absorber les ventes." },
  { t: "p", text: "Le graphique est donc la représentation visible d'une dynamique transactionnelle." },
  { t: "p", text: "Tant que tu raisonnes uniquement en figures graphiques, tu risques de décrire les mouvements passés sans comprendre le contexte qui les a produits." },
  { t: "p", text: "C'est précisément ce contexte que notre approche du Price Action cherche à identifier." },
  { t: "h2", text: "Comprendre la structure de marché en trading." },
  { t: "p", text: "La structure de marché représente l'organisation des mouvements du prix dans le temps." },
  { t: "p", text: "Elle permet de distinguer trois configurations principales." },
  { t: "h3", text: "La structure haussière" },
  { t: "p", text: "Le prix forme généralement une succession de sommets et de creux ascendants." },
  { t: "p", text: "Cette configuration traduit une progression du prix, sans pour autant garantir sa continuation." },
  { t: "h3", text: "La structure baissière" },
  { t: "p", text: "Le prix forme généralement une succession de sommets et de creux descendants." },
  { t: "p", text: "Les mouvements baissiers dominent la structure observée." },
  { t: "h3", text: "La consolidation" },
  { t: "p", text: "Le prix évolue entre différentes zones de réaction, sans établir de direction dominante suffisamment claire." },
  { t: "p", text: "On parle également de range." },
  { t: "p", text: "Comprendre la structure du marché permet de replacer chaque mouvement dans son contexte." },
  { t: "p", text: "Une impulsion haussière au sein d'une structure baissière ne possède pas nécessairement la même signification qu'une impulsion haussière au sein d'une tendance déjà établie." },
  { t: "p", text: "Le contexte précède toujours l'interprétation." },
  { t: "image", src: "/blog/price-action-structures.svg", alt: "Structure de marché en trading : tendance haussière, tendance baissière et consolidation.", caption: "Schémas pédagogiques sans données de marché.", width: 640, height: 570 },
  { t: "h2", text: "La liquidité en trading : le carburant des mouvements." },
  { t: "p", text: "La liquidité désigne la facilité avec laquelle un actif peut être acheté ou vendu sans provoquer une variation importante de son prix." },
  { t: "p", text: "Les gros intervenants ne peuvent pas toujours exécuter une position massive d'un seul coup sans faire déraper le prix contre eux." },
  { t: "p", text: "Ils ont besoin de contreparties, c'est-à-dire d'ordres disponibles pour faciliter leur exécution." },
  { t: "p", text: "Dans une lecture Price Action, certaines zones du graphique peuvent correspondre à des concentrations potentielles d'ordres." },
  { t: "p", text: "Par exemple :" },
  { t: "list", items: [
    "Au-dessus de sommets clairement identifiables.",
    "Sous des creux significatifs.",
    "Autour de niveaux de prix particulièrement observés.",
    "Aux extrémités de certaines zones de consolidation."
  ] },
  { t: "p", text: "Ces niveaux peuvent attirer l'attention des participants au marché, notamment lorsque des ordres stop ou des ordres d'entrée y sont placés." },
  { t: "p", text: "C'est l'une des raisons pour lesquelles le prix peut dépasser un sommet ou un creux avant de repartir dans l'autre sens." },
  { t: "p", text: "Cependant, un graphique seul ne permet pas de connaître avec certitude l'emplacement de tous les ordres ni les intentions des acteurs institutionnels." },
  { t: "quote", text: "Le prix ne se déplace pas pour te piéger personnellement. Comprendre les mécanismes de liquidité permet de prendre du recul sur ses mouvements." },
  { t: "h2", text: "Offre et demande : comprendre les zones de réaction du prix." },
  { t: "p", text: "Les zones d'offre et de demande constituent des éléments importants de notre lecture spatiale du marché." },
  { t: "p", text: "Une zone de demande correspond à un intervalle de prix depuis lequel une pression acheteuse significative a été observée." },
  { t: "p", text: "Une zone d'offre correspond à un intervalle depuis lequel une pression vendeuse significative a été observée." },
  { t: "p", text: "Ces zones permettent d'identifier des endroits où le prix a précédemment réagi." },
  { t: "p", text: "Mais une zone ne constitue pas un signal automatique." },
  { t: "p", text: "Sa pertinence dépend notamment de la structure du marché, du contexte dans lequel elle apparaît et du comportement du prix lorsqu'il y revient." },
  { t: "p", text: "L'analyse ne repose donc pas sur le niveau seul, mais sur l'ensemble des éléments qui lui donnent du sens." },
  { t: "h2", text: "Déséquilibre, retour, continuation." },
  { t: "p", text: "Une impulsion importante peut laisser derrière elle une zone de déséquilibre : un intervalle de prix traversé rapidement, traduisant notamment une différence entre la pression acheteuse et la pression vendeuse." },
  { t: "p", text: "Le marché peut revenir dans cette zone avant de reprendre sa direction, mais ce retour n'est ni systématique ni garanti." },
  { t: "p", text: "Identifier ces zones, observer le comportement du prix lors d'un éventuel retour et confronter cette observation à la structure globale : voilà une lecture spatiale qui ne dépend pas exclusivement d'indicateurs en retard." },
  { t: "image", src: "/blog/price-action-liquidity.svg", alt: "Repli du prix dans une zone de demande puis continuation vers une zone de liquidité", caption: "Illustration d'un repli dans une zone de demande, suivi d'une continuation vers la liquidité.", width: 1000, height: 440 },
  { t: "h3", text: "Exemple de lecture du Price Action" },
  { t: "p", text: "Imaginons un marché évoluant dans une structure haussière." },
  { t: "p", text: "Une impulsion se forme depuis une zone de demande, puis le prix revient progressivement vers cette zone." },
  { t: "p", text: "Un trader utilisant le Price Action peut alors observer plusieurs éléments :" },
  { t: "list", items: [
    "La structure globale est-elle toujours cohérente ?",
    "La zone de demande provoque-t-elle une réaction du prix ?",
    "Où se trouvent les prochaines zones de liquidité potentielles ?",
    "Quels éléments remettraient en question le scénario initial ?"
  ] },
  { t: "p", text: "Cette lecture ne garantit pas la continuation du mouvement." },
  { t: "p", text: "Elle permet simplement de construire une hypothèse structurée plutôt que d'interpréter chaque bougie de manière isolée." },
  { t: "h2", text: "De la théorie à l'exécution." },
  { t: "p", text: "Cette mécanique n'a aucune valeur opérationnelle sans cadre d'exécution." },
  { t: "p", text: "Savoir où se trouve une zone de liquidité ne suffit pas si l'on intervient sans invalidation claire, sans plan de trading ni gestion du risque." },
  { t: "p", text: "La méthode et la discipline sont les deux faces d'une même pièce :" },
  { t: "p", text: "L'une dit où regarder." },
  { t: "p", text: "L'autre définit les conditions dans lesquelles agir et le risque que l'on accepte d'engager." },
  { t: "p", text: "Pour approfondir ces deux dimensions, découvre également :" },
  { t: "links", items: [
    {"label": "La gestion du risque en trading et le money management", "href": "/blog/gestion-du-risque-la-variable-que-tu-controles"},
    {"label": "Comment construire un plan et une routine de trading", "href": "/blog/routine-execution-impermeable"},
    {"label": "La psychologie du trading et les erreurs d'exécution", "href": "/blog/pourquoi-90-pourcent-des-traders-echouent"}
  ] },
  { t: "p", text: "Comprendre le Price Action constitue une étape de l'apprentissage." },
  { t: "p", text: "Savoir l'intégrer à un processus d'analyse, d'exécution et de gestion du risque en constitue une autre." },
];

const cta: NonNullable<Article["cta"]> = {
  title: "Apprends à lire le marché, pas simplement à reconnaître des configurations.",
  paragraphs: [
    "Tu peux connaître les concepts de liquidité, d'offre et de demande et continuer à rencontrer des difficultés dans leur application.",
    "C'est précisément le rôle de l'accompagnement KILLEURUSD.",
    "Notre formation associe une méthode de lecture du prix, une approche structurée de la gestion du risque et un coaching trading individuel chaque semaine pendant trois mois.",
    "L'objectif : t'aider à comprendre le marché, identifier tes erreurs d'analyse et développer progressivement ton autonomie.",
  ],
  links: [
    {"label": "Découvrir la méthode et le programme KILLEURUSD", "href": "/#programme"},
    {"label": "Découvrir la philosophie de Rayane, fondateur de KILLEURUSD", "href": "/vision"},
  ],
  back: {"label": "Retour aux articles et ressources pédagogiques", "href": "/blog"},
};

// Estimation à 220 mots/minute, hors navigation et boutons.
const readingText = blocks.flatMap((block) => {
  if ("text" in block) return [block.text];
  if (block.t === "image") return block.caption ? [block.caption] : [];
  if (block.t === "list") return block.items;
  if (block.t === "links") return block.items.map(({ label }) => label);
  return [];
}).concat(cta.title, cta.paragraphs.flatMap((paragraph) => typeof paragraph === "string" ? [paragraph] : paragraph.items)).join(" ");
const readTime = Math.ceil(readingText.trim().split(/\s+/).length / 220);

export const priceActionArticle: Article = {
  slug: "mecanique-price-action-institutionnel",
  title: "La mécanique sous-jacente du Price Action institutionnel",
  category: "Méthode",
  date: "2023-09-28",
  dateLabel: "28 septembre 2023",
  excerpt: "Apprends à comprendre le Price Action, à identifier la structure du marché et à développer une lecture plus approfondie des graphiques.",
  metaTitle: "Price Action en Trading : Structure et Liquidité | KILLEURUSD",
  metaDescription: "Comprends le Price Action en trading, la structure du marché, les zones de liquidité et les déséquilibres grâce à l'approche institutionnelle KILLEURUSD.",
  cover: "/blog/price-action-cover.svg",
  author: {"name": "Rayane", "href": "/vision"},
  readTime: readTime + " min",
  blocks,
  cta,
};
