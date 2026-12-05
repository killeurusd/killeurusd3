import {
  ArrowRight, Target, TrendingUp, ShieldAlert, CheckCircle,
  CheckCircle2, Crosshair, Activity, ShieldCheck, Brain, X,
  PlayCircle, Users, Wrench, Radio, Star, Download,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading, LinkButton } from "../primitives";
import HeroChart from "../HeroChart";
import FounderCard from "../FounderCard";
import FaqAccordion from "../FaqAccordion";
import LeadForm from "../LeadForm";
import CountUp from "../CountUp";
import { COHORT } from "../offer";
import avis1 from "../../../public/avis-1.png";
import avis2 from "../../../public/avis-2.png";
import avis3 from "../../../public/avis-3.png";

// Server Component : aucune hydratation pour le gros du contenu. Les seules parties
// interactives sont isolées en îlots client (Faq, LeadForm) ; les CTA sont des <Link>.
const resources = [
  {
    "title": "Comprendre le Price Action",
    "description": "Structure de marché, liquidité, offre et demande : découvre les mécanismes sous-jacents du prix.",
    "href": "/blog/mecanique-price-action-institutionnel"
  },
  {
    "title": "Gestion du risque en trading",
    "description": "Money management, taille de position et ratios risque/rendement : apprends à mieux encadrer ton exposition.",
    "href": "/blog/gestion-du-risque-la-variable-que-tu-controles"
  },
  {
    "title": "Plan et routine de trading",
    "description": "Structure tes sessions et développe une méthode d'exécution répétable.",
    "href": "/blog/routine-execution-impermeable"
  },
  {
    "title": "Psychologie du trading",
    "description": "Comprends les erreurs comportementales qui peuvent compromettre ton exécution.",
    "href": "/blog/pourquoi-90-pourcent-des-traders-echouent"
  }
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* 1. HERO PUISSANT */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden border-b border-zinc-900">
        <div className="ambient-halo" aria-hidden="true"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(122,15,15,0.08),transparent_50%)]"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-3xl hero-in">
            <div className="inline-flex items-center space-x-2 bg-[#111114] border border-zinc-800 rounded-sm px-4 py-1.5 mb-8 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#7A0F0F] animate-pulse"></span>
              <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Formation Trading &amp; Coaching Individuel</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.05] tracking-tight mb-8">
              ARRÊTE DE TRADER <br /> AU HASARD.
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 mb-4 leading-relaxed font-medium">
              Apprends le trading grâce à une méthode d&apos;analyse technique fondée sur des principes éprouvés depuis plus d&apos;un siècle.
            </p>
              <p className="text-lg md:text-xl text-zinc-400 mb-10 leading-relaxed font-medium">Price Action, gestion du risque et coaching trading individuel : transforme tes sessions en une exécution structurée, disciplinée et professionnelle.</p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <LinkButton href="#programme" variant="primary" className="group">
                Accéder au programme
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </LinkButton>
              <LinkButton href="/contact" variant="secondary">
                Planifier un échange
              </LinkButton>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-400 font-medium">
              <div className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#C9A227] mr-2" /> Écosystème complet</div>
              <div className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#C9A227] mr-2" /> Coaching hebdomadaire</div>
              <div className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#C9A227] mr-2" /> Accès à vie</div>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="aspect-[4/3] bg-[#0B0B0D] border border-zinc-800 rounded-sm overflow-hidden relative shadow-[0_0_50px_rgba(0,0,0,0.8)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,rgba(122,15,15,0.12),transparent_60%)]"></div>
              <div className="absolute inset-x-8 bottom-8 top-12 border border-zinc-800/50 bg-[#111114]/80 backdrop-blur flex flex-col p-4 rounded-sm">
                <div className="flex justify-between items-center border-b border-zinc-800/50 pb-3 mb-4">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                    <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                    <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                  </div>
                  <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider">Analyse structurelle</span>
                </div>
                <div className="flex-1 flex items-center justify-center min-h-0">
                  <HeroChart />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROBLÈME / MIROIR */}
      <section className="py-24 bg-[#0B0B0D]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="Le constat"
            title="Pourquoi accumuler les heures sur les graphiques ne suffit plus."
          />
          <p className="text-center text-zinc-400 max-w-3xl mx-auto mb-16 text-lg">
            La motivation n&apos;est pas le problème. C&apos;est l&apos;absence de processus. S&apos;éparpiller entre quinze stratégies et chercher le signal miracle transforme progressivement le trading en pari.
          </p>

          <div data-reveal-stagger className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: "L'instabilité stratégique", paragraphs: ["Tu testes une méthode, puis une autre à la première série de pertes. Price Action, figures chartistes, indicateurs techniques... À force de tout effleurer, tu ne maîtrises absolument rien en profondeur."] },
              { icon: ShieldAlert, title: "L'illusion du setup parfait", paragraphs: ["Tu crois encore qu'il existe un raccourci, un indicateur magique ou un canal VIP qui réglera tout. Résultat : tu restes totalement dépendant."] },
              { icon: TrendingUp, title: "L'exécution émotionnelle", paragraphs: ["Tu entres par FOMO, tu coupes par peur. Tu multiplies les positions (overtrading) ou cherches à récupérer tes pertes (revenge trading).", "Sans logique mathématique ni plan de trading strict, ton capital peut rapidement s'éroder."] },
            ].map((item, idx) => (
              <div key={idx} className="card-rise bg-[#111114] border border-zinc-800 p-8 rounded-sm hover:border-[#7A0F0F]">
                <item.icon className="w-10 h-10 text-[#7A0F0F] mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 leading-tight">{item.title}</h3>
                {item.paragraphs.map((paragraph) => <p key={paragraph} className="text-zinc-400 leading-relaxed text-sm mt-2">{paragraph}</p>)}
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-[#C9A227] font-bold text-xl uppercase tracking-wider">
              Le problème n&apos;est pas ton potentiel.<br />C&apos;est le désordre de ton approche.
            </p>
          </div>
        </div>
      </section>

      {/* 3. NOUVELLE APPROCHE / MÉTHODE */}
      <section className="py-24 bg-[#111114] border-y border-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="Le changement de paradigme"
            title="Une méthode limpide. Une exécution clinique. Une discipline mathématique."
          />
          <p className="text-center text-zinc-400 max-w-3xl mx-auto mb-4 text-lg">
            Chez KILLEURUSD, tu n&apos;apprends pas à empiler les indicateurs.
          </p>
              <p className="text-center text-zinc-400 max-w-3xl mx-auto mb-16 text-lg">Tu apprends à déchiffrer le marché grâce au Price Action et à des concepts institutionnels intemporels, pour ensuite les appliquer avec rigueur dans le réel.</p>

          <div data-reveal-stagger className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Crosshair, title: "Lecture spatiale", subtitle: "Analyse technique & Price Action", paragraphs: ["Apprends à lire un graphique de trading, à comprendre la structure du marché, à identifier les zones de liquidité et à interpréter les dynamiques d'offre et de demande, sans bruit."] },
              { icon: Activity, title: "Exécution clinique", subtitle: "Plan de trading", paragraphs: ["Définition stricte des points d'entrée, placement du stop loss, identification des niveaux d'invalidation et respect du timing d'exécution.", "Chaque intervention doit répondre à des règles définies en amont."] },
              { icon: ShieldCheck, title: "Gestion asymétrique", subtitle: "Gestion du risque & Money Management", paragraphs: ["Protection du capital, calcul de la taille de position et utilisation de ratios risque/rendement.", "Une approche mathématique conçue pour encadrer ton exposition financière sur le long terme."] },
              { icon: Brain, title: "Maîtrise psychologique", subtitle: "Psychologie du trading", paragraphs: ["Cultiver la patience, accepter les probabilités et construire une routine de trading pour mieux maîtriser tes réactions émotionnelles et respecter ton plan."] },
            ].map((pillar, idx) => (
              <div key={idx} className="card-rise bg-[#0B0B0D] border border-zinc-800 p-8 rounded-sm group hover:bg-zinc-900 hover:border-[#C9A227]/40">
                <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-sm flex items-center justify-center mb-6 group-hover:border-[#C9A227] transition-colors">
                  <pillar.icon className="w-6 h-6 text-[#C9A227]" />
                </div>
                <h3 className="text-white font-bold mb-3">{pillar.title}</h3>
                <p className="text-[#C9A227] text-sm font-medium mb-3">{pillar.subtitle}</p>
                {pillar.paragraphs.map((paragraph) => <p key={paragraph} className="text-zinc-400 text-sm leading-relaxed mt-2">{paragraph}</p>)}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TRANSFORMATION */}
      <section className="py-24 bg-[#0B0B0D]">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading subtitle="L'évolution" title="Passe du bruit à la clarté." />

          <div data-reveal-stagger className="grid md:grid-cols-2 gap-8 lg:gap-16 items-stretch">
            <div className="bg-[#111114] border border-zinc-800 p-8 md:p-10 rounded-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <X className="w-24 h-24 text-red-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-8 border-b border-zinc-800 pb-4">Le trading amateur</h3>
              <ul className="space-y-6 relative z-10">
                {[
                  "Sauter frénétiquement d'une stratégie à l'autre.",
                  "Prendre des positions guidées par l'émotion.",
                  "Polluer ses graphiques avec des indicateurs en retard.",
                  "Sous-traiter ses décisions à des signaux ou des alertes.",
                  "Opérer sans aucun plan de gestion du risque.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-zinc-400">
                    <X className="w-5 h-5 text-[#7A0F0F] mr-4 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0B0B0D] border border-[#C9A227]/30 p-8 md:p-10 rounded-sm relative overflow-hidden shadow-[0_0_30px_rgba(201,162,39,0.05)]">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <CheckCircle className="w-24 h-24 text-[#C9A227]" />
              </div>
              <h3 className="text-2xl font-bold text-[#C9A227] mb-8 border-b border-[#C9A227]/20 pb-4">L'approche professionnelle</h3>
              <ul className="space-y-6 relative z-10">
                {[
                  "Identifier précisément les zones clés du marché.",
                  "Savoir justifier factuellement chaque entrée en position.",
                  "Appliquer un processus d'analyse technique répétable et épuré.",
                  "Gérer son exposition financière de manière rigoureuse.",
                  "Analyser ses décisions grâce à un journal de trading.",
                  "Traiter le trading avec l'exigence d'un véritable métier.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-white font-medium">
                    <CheckCircle2 className="w-5 h-5 text-[#C9A227] mr-4 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="text-center text-zinc-400 mt-12 font-bold max-w-2xl mx-auto">
            Notre objectif n'est pas de vendre de l'illusion. Notre mission est d'inculquer une méthode concrète, applicable et pensée pour durer.
          </p>
        </div>
      </section>

      {/* 5. DÉTAIL DE L'OFFRE */}
      <section id="programme" className="py-24 bg-gradient-to-b from-[#111114] to-[#0B0B0D] border-y border-zinc-900">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading subtitle="L'écosystème KILLEURUSD" title="Ce que tu rejoins vraiment." />

          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-xl text-white font-medium mb-4">
              Tu ne rejoins pas ici une simple formation de trading de plus.
            </p>
            <p className="text-zinc-400 leading-relaxed mb-4">
              Tu rejoins un programme conçu pour t&apos;aider à comprendre le marché, corriger tes erreurs et progresser avec un accompagnement réel.
            </p>
          </div>

          <div data-reveal-stagger className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* CARTE 1: MODULES */}
            <div className="card-rise bg-[#0B0B0D] border border-zinc-800 p-8 rounded-sm hover:border-zinc-700 flex flex-col h-full">
              <PlayCircle className="w-10 h-10 text-white mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Les modules de formation</h3>
              <p className="text-zinc-400 mb-6 text-sm">Que tu sois débutant en trading ou déjà expérimenté, tu accèdes immédiatement à l&apos;ensemble de nos ressources pédagogiques.</p>
              <p className="text-zinc-400 mb-6 text-sm">Ces modules ont été conçus pour t&apos;aider à :</p>
              <ul className="space-y-3 mb-6 flex-1">
                {[
                  "Maîtriser la lecture du prix grâce au Price Action.",
                  "Développer tes compétences en analyse graphique.",
                  "Comprendre la structure du marché et la véritable nature de la liquidité.",
                  "Bâtir un plan de trading strict et cohérent.",
                  "Intégrer les probabilités et la gestion du risque à tes décisions.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A227] mr-3 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-zinc-400 text-sm">Tu progresses à ton rythme, avec un cadre méthodologique commun.</p>
            </div>

            {/* CARTE 2: GROUPE PRIVÉ */}
            <div className="card-rise bg-[#0B0B0D] border border-zinc-800 p-8 rounded-sm hover:border-zinc-700 flex flex-col h-full">
              <Users className="w-10 h-10 text-white mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Le groupe privé d&apos;analyses et de trades</h3>
              <p className="text-zinc-400 mb-6 text-sm">
                Tu rejoins un canal exclusif où je partage quotidiennement mes lectures de marché, mes setups et la gestion de mes positions en direct.
              </p>
              <ul className="space-y-3 mb-6 flex-1">
                {[
                  "Suivre l'action des prix au jour le jour.",
                  "Comprendre factuellement les décisions prises.",
                  "Identifier les configurations de marché nécessitant de la prudence.",
                  "Échanger avec des membres confirmés.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A227] mr-3 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-zinc-400 text-sm">L&apos;objectif n&apos;est pas de copier mes positions, mais de comprendre le raisonnement qui les précède.</p>
            </div>

            {/* CARTE 3: COACHING PRIVÉ */}
            <div className="card-rise bg-[#111114] border border-[#C9A227]/40 p-8 rounded-sm shadow-[0_0_30px_rgba(201,162,39,0.05)] relative overflow-hidden flex flex-col h-full">
              <div className="absolute top-0 right-0 bg-[#C9A227] text-[#0B0B0D] text-[10px] font-bold uppercase tracking-widest px-3 py-1">Accélérateur</div>
              <Target className="w-10 h-10 text-white mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Un coaching trading individuel chaque semaine pendant 3 mois</h3>
              <p className="text-zinc-400 mb-6 text-sm">Tu peux connaître la théorie et continuer à reproduire les mêmes erreurs.</p>
              <p className="text-zinc-400 mb-4 text-sm">C&apos;est là que l&apos;accompagnement individuel fait la différence.</p>
              <p className="text-zinc-400 mb-4 text-sm">Pendant 3 mois, tu bénéficies d&apos;une heure de coaching privé par semaine, en face-à-face, adaptée à ton niveau et à tes difficultés.</p>
              <p className="text-zinc-400 mb-4 text-sm">Au programme :</p>
              <ul className="space-y-3 mb-6 flex-1">
                {[
                  "Audit complet de tes trades de la semaine.",
                  "Identification de tes erreurs d'analyse technique.",
                  "Mise en lumière et correction de tes biais psychologiques.",
                  "Affinement de tes points d'entrée et de ton plan de trading.",
                  "Analyse de ton journal de trading.",
                  "Mise en place d'objectifs de rigueur mesurables.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A227] mr-3 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-zinc-400 mb-3 text-sm">Tu n&apos;as pas seulement accès à une méthode.</p>
              <p className="text-zinc-400 mb-3 text-sm">Tu bénéficies d&apos;un regard extérieur pour identifier ce que tu ne vois pas encore dans ta propre pratique.</p>
            </div>

            {/* CARTE 4: LIVES */}
            <div className="card-rise bg-[#111114] border border-[#C9A227]/40 p-8 rounded-sm shadow-[0_0_30px_rgba(201,162,39,0.05)] relative overflow-hidden flex flex-col h-full">
              <div className="absolute top-0 right-0 bg-[#C9A227] text-[#0B0B0D] text-[10px] font-bold uppercase tracking-widest px-3 py-1">Communauté</div>
              <Radio className="w-10 h-10 text-white mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">1 live de groupe par semaine</h3>
              <p className="text-zinc-400 mb-6 text-sm">Le rendez-vous hebdomadaire de la communauté. Un live de groupe d&apos;une heure minimum chaque semaine pour :</p>
              <ul className="space-y-3 mb-6 flex-1">
                {[
                  "Prendre du recul macroéconomique sur la semaine écoulée.",
                  "Décortiquer à froid les configurations techniques complexes.",
                  "Identifier les risques et les scénarios de marché à venir.",
                  "Répondre en direct à tes interrogations techniques.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A227] mr-3 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CARTE 5: BOITE A OUTILS */}
            <div className="lg:col-span-2 bg-gradient-to-r from-[#0B0B0D] to-[#111114] border border-zinc-800 p-8 md:p-12 rounded-sm hover:border-[#7A0F0F]/40 transition-colors flex flex-col gap-8 relative overflow-hidden group">
              <div className="absolute -inset-24 bg-gradient-to-r from-[#7A0F0F]/0 via-[#7A0F0F]/5 to-[#7A0F0F]/0 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-700"></div>

              <div className="relative z-10 flex items-center mb-2">
                <div className="w-16 h-16 bg-[#111114] border border-zinc-800 rounded-full flex items-center justify-center shrink-0 group-hover:border-[#C9A227] transition-colors shadow-lg mr-6">
                  <Wrench className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Une boîte à outils exclusive</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl">
                    Des outils conçus pour t&apos;aider à progresser avec plus de rigueur, plus de clarté et plus d&apos;efficacité.
                  </p>
                </div>
              </div>

              <div className="relative z-10 grid md:grid-cols-3 gap-6 w-full">
                <div className="card-rise bg-[#0B0B0D] border border-zinc-800/50 p-6 rounded-sm hover:border-zinc-700">
                  <h4 className="text-white font-bold text-sm flex items-center mb-3">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A227] mr-2 shrink-0" /> Outils d&apos;IA
                  </h4>
                  <p className="text-zinc-400 text-xs leading-relaxed">Pour gagner du temps, mieux structurer ton analyse et accélérer ton travail, sans remplacer ton propre jugement.</p>
                </div>
                <div className="card-rise bg-[#0B0B0D] border border-zinc-800/50 p-6 rounded-sm hover:border-zinc-700">
                  <h4 className="text-white font-bold text-sm flex items-center mb-3">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A227] mr-2 shrink-0" /> Indicateurs techniques
                  </h4>
                  <p className="text-zinc-400 text-xs leading-relaxed">Développés pour t&apos;aider à lire le marché avec plus de précision et compléter ton analyse graphique.</p>
                </div>
                <div className="card-rise bg-[#0B0B0D] border border-zinc-800/50 p-6 rounded-sm hover:border-zinc-700">
                  <h4 className="text-white font-bold text-sm flex items-center mb-3">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A227] mr-2 shrink-0" /> Journal de trading en ligne
                  </h4>
                  <p className="text-zinc-400 text-xs leading-relaxed">Pour suivre tes performances, documenter tes positions, comprendre tes erreurs et mesurer ta progression.</p>
              <p className="text-zinc-400 text-xs mt-3">Ton journal de trading te permet d&apos;évaluer la qualité de ton exécution, au-delà des simples gains et pertes.</p>
                </div>
              </div>

              <div className="relative z-10 mt-2 border-t border-zinc-800 pt-6">
                <p className="text-sm text-zinc-300 font-medium mb-2">
                  Ce ne sont pas des gadgets décoratifs. Ce sont des outils pensés pour accompagner concrètement ta progression et renforcer ton cadre de travail.
                </p>
                <p className="text-xs text-zinc-400">
                  Tu ne repars pas seulement avec une méthode. Tu repars aussi avec un véritable arsenal de travail pour mieux analyser, mieux exécuter et mieux progresser dans le temps.
                </p>
              </div>
            </div>
          </div>

          {/* SECTION ONBOARDING */}
          <div className="bg-[#0B0B0D] border border-[#C9A227]/20 p-8 md:p-12 rounded-sm mt-12 shadow-[0_0_40px_rgba(201,162,39,0.03)]">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">Comment se passe ton inscription ?</h3>
            <p className="text-center text-zinc-400 max-w-2xl mx-auto mb-12">
              Tout est mis en place pour que tu puisses démarrer rapidement, être accompagné dès le départ et savoir exactement par où commencer.
            </p>

            <div data-reveal-stagger className="grid md:grid-cols-4 gap-6">
              <div className="card-rise bg-[#111114] border border-zinc-800 p-6 rounded-sm relative hover:border-[#C9A227]/40">
                <div className="w-8 h-8 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center mb-6">
                  <span className="text-white text-sm font-black">01</span>
                </div>
                <h4 className="text-base font-bold text-white mb-3">Validation de ton inscription</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">Dès que ton paiement est validé, tu accèdes immédiatement aux modules de formation ainsi qu&apos;aux outils inclus dans le programme.</p>
              </div>

              <div className="card-rise bg-[#111114] border border-zinc-800 p-6 rounded-sm relative hover:border-[#C9A227]/40">
                <div className="w-8 h-8 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center mb-6">
                  <span className="text-white text-sm font-black">02</span>
                </div>
                <h4 className="text-base font-bold text-white mb-3">Planification de ta première séance</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">Tu peux réserver directement ta première heure de coaching trading individuel pour lancer ton accompagnement dans les meilleures conditions.</p>
              </div>

              <div className="card-rise bg-[#111114] border border-zinc-800 p-6 rounded-sm relative hover:border-[#C9A227]/40">
                <div className="w-8 h-8 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center mb-6">
                  <span className="text-white text-sm font-black">03</span>
                </div>
                <h4 className="text-base font-bold text-white mb-3">Accès aux groupes privés</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">Sous 24 heures maximum, tu reçois tes accès aux différents groupes privés de la communauté pour suivre les analyses, les prises de position et la dynamique du programme.</p>
              </div>

              <div className="card-rise bg-[#111114] border border-zinc-800 p-6 rounded-sm relative hover:border-[#C9A227]/40">
                <div className="w-8 h-8 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center mb-6">
                  <span className="text-white text-sm font-black">04</span>
                </div>
                <h4 className="text-base font-bold text-white mb-3">Intégration puis suivi personnalisé</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">La première séance sert à faire le point sur ton niveau, t&apos;expliquer le fonctionnement du programme et poser les bases de ton suivi.</p>
              <p className="text-sm text-zinc-400 leading-relaxed mt-3">Les séances suivantes sont consacrées à la correction, à la pratique et à ta progression.</p>
              </div>
            </div>
          </div>

          {/* PRICE BLOCK */}
          <div className="mt-16 bg-[#111114] border border-zinc-800 p-8 md:p-12 text-center rounded-sm max-w-3xl mx-auto shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#7A0F0F] blur-[100px] opacity-20"></div>
            <h3 className="text-3xl font-extrabold text-white mb-2">Ce que tu rejoins vraiment.</h3>
            <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">Tu n&apos;investis donc pas dans de simples modules. Tu rejoins une méthode, un suivi et un environnement de travail conçus pour faire évoluer ton trading dans le réel.</p>
            <div className="text-6xl font-black text-white mb-4"><CountUp end={997} suffix=" $" /></div>
            <div className="text-zinc-400 text-sm mb-8 font-medium">Paiement unique. Accès à vie à la plateforme de formation, selon les conditions prévues dans nos CGV.<br />Inclus : l&apos;accompagnement privé (1h/semaine) pendant 3 mois.</div>
            <LinkButton href="/checkout" className="w-full sm:w-auto px-16 py-5 text-lg">
              Accéder au programme
            </LinkButton>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-8 text-xs text-zinc-300 font-medium">
              <span className="flex items-center"><ShieldCheck className="w-4 h-4 text-[#C9A227] mr-2" /> Paiement sécurisé par Stripe</span>
              <span className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#C9A227] mr-2" /> Droit de rétractation de 14 jours pour les consommateurs</span>
              <span className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#C9A227] mr-2" /> Sans abonnement caché</span>
            </div>
            <p className="text-xs text-zinc-400 mt-6 max-w-lg mx-auto">
              <strong className="text-white">Prochaine cohorte : {COHORT.seats} places.</strong><br />Un effectif réduit pour garantir un véritable suivi en petit comité.
            </p>
            <p className="text-xs text-zinc-400 mt-4 max-w-lg mx-auto">
              Le trading comporte un risque élevé de perte en capital. Ce programme est <strong>éducatif</strong> et ne constitue pas un conseil en investissement. Aucun gain ni résultat financier n&apos;est garanti. Les performances passées ne préjugent pas des performances futures.
            </p>
          </div>
        </div>
      </section>

      {/* 6. À QUI C'EST DESTINÉ */}
      <section className="py-24 bg-[#0B0B0D]">
        <div data-reveal-stagger className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-white mb-8 border-l-4 border-[#C9A227] pl-4">Cette formation est faite pour toi si...</h2>
            <ul className="space-y-4">
              {[
                "Tu en as marre de changer sans cesse de méthode.",
                "Tu veux enfin comprendre ce que tu fais sur un graphique.",
                "Tu souhaites apprendre le trading sérieusement.",
                "Tu veux arrêter le trading au pif.",
                "Tu souhaites développer ton autonomie.",
                "Tu acceptes qu'une progression réelle demande du travail.",
              ].map((item, i) => (
                <li key={i} className="flex items-start text-zinc-400">
                  <CheckCircle className="w-5 h-5 text-[#C9A227] mr-3 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-8 border-l-4 border-[#7A0F0F] pl-4">Ce n'est PAS pour toi si...</h2>
            <ul className="space-y-4">
              {[
                "Tu cherches un miracle ou une pilule magique.",
                "Tu veux juste copier-coller des signaux Telegram.",
                "Tu refuses d'appliquer une discipline stricte.",
                "Tu veux gagner vite sans prendre le temps d'apprendre.",
                "Tu n'es pas prêt à te remettre en question.",
              ].map((item, i) => (
                <li key={i} className="flex items-start text-zinc-400">
                  <X className="w-5 h-5 text-[#7A0F0F] mr-3 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. PREUVES & TÉMOIGNAGES */}
      <section className="py-24 bg-[#111114] border-y border-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Preuves du terrain" title="Ils ont arrêté d'espérer. Ils exécutent." />

          <div data-reveal-stagger className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              { name: "Thomas", level: "2 ans de trading · Autodidacte trop dispersé", text: "Je passais d’une méthode à l’autre sans jamais construire une vraie base. Ce cadre m’a permis de nettoyer mes graphiques, de simplifier mes prises de décision et surtout d'identifier mes biais cognitifs récurrents." },
              { name: "Julien", level: "Débutant · Structuration depuis zéro", text: "Au lieu de brûler mon capital en testant des indicateurs inutiles, j’ai posé des bases saines. Le mentoring hebdomadaire apporte une valeur inestimable, car il ne laisse aucune erreur sous silence." },
              { name: "Sarah", level: "3 ans de trading · Exécution instable", text: "J’avais déjà le bagage technique, mais je manquais cruellement de discipline. KILLEURUSD m’a imposé l'exigence clinique qu'il me manquait pour enfin lisser ma courbe de résultats." },
            ].map((testimonial, idx) => (
              <div key={idx} className="card-rise bg-[#0B0B0D] border border-zinc-800 p-8 flex flex-col justify-between hover:border-zinc-700">
                <div>
                  <div className="flex text-[#C9A227] mb-6">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-zinc-300 italic mb-8 leading-relaxed text-sm">« {testimonial.text} »</p>
                </div>
                <div className="border-t border-zinc-800 pt-4">
                  <div className="font-bold text-white uppercase tracking-wider text-sm">{testimonial.name}</div>
                  <div className="text-xs text-[#C9A227] font-bold mt-1 uppercase tracking-widest">{testimonial.level}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 mb-16">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">Les retours de nos élèves</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[avis1, avis2, avis3].map((img, idx) => (
                <div key={idx} className="bg-[#0B0B0D] border border-zinc-800 p-2 rounded-sm group relative overflow-hidden">
                  <div className="bg-[#111114] flex items-center justify-center overflow-hidden rounded-sm min-h-[200px]">
                    <Image
                      src={img}
                      alt={`Capture d'un retour d'élève dans le groupe privé (${idx + 1})`}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-zinc-400 text-xs mt-6 uppercase tracking-wider">Extraits issus de notre groupe privé et du suivi des élèves.</p>
              <p className="text-center italic text-zinc-400 text-xs mt-4">Ces témoignages reflètent des expériences individuelles et ne constituent pas une garantie de résultats similaires.</p>
          </div>

          <div className="card-rise bg-[#0B0B0D] border border-zinc-800 p-8 rounded-sm text-center hover:border-zinc-700">
            <h3 className="text-white font-bold uppercase tracking-wider mb-6">Pourquoi faire confiance à cette approche ?</h3>
            <div className="flex flex-wrap justify-center gap-8 text-sm text-zinc-400">
              <div className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#C9A227] mr-2" /> +10 ans de pratique réelle</div>
              <div className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#C9A227] mr-2" /> Zéro promesse de gains</div>
              <div className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#C9A227] mr-2" /> Audit des performances</div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SECTION FONDATEUR */}
      <section className="py-24 bg-[#0B0B0D]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <FounderCard className="aspect-[4/5] shadow-[0_0_30px_rgba(0,0,0,0.5)]" />
          <div>
            <SectionHeading subtitle="L'expertise" title="Tu n'as pas besoin de promesses, mais d'une méthode." align="left" />
            <h3 className="text-2xl font-bold text-white mb-6">Le marché exige de la discipline, pas seulement de la motivation.</h3>
            <div className="text-zinc-400 space-y-6 leading-relaxed text-base">
              <p>Je n&apos;ai aucun intérêt à te vendre l&apos;illusion d&apos;une richesse éclair. Mon rôle est de te transmettre un processus rigoureux, éprouvé sur le terrain, et de t&apos;aider à corriger tes erreurs jusqu&apos;à l&apos;autonomie.</p>
              <p>L&apos;industrie du trading s&apos;est transformée en un marché de l&apos;attention toxique. Mais derrière l&apos;écran, le marché reste un environnement probabiliste impitoyable. L&apos;improvisation et l&apos;absence de gestion du risque peuvent coûter cher.</p>
              <div className="border-l-2 border-[#C9A227] pl-6 my-8">
                <p className="text-white font-bold italic">&quot;La régularité ne se trouve pas dans un setup caché. Elle découle de l'exécution implacable d'un plan préétabli.&quot;</p>
              </div>
              <p>KILLEURUSD a été fondé sur cette exigence : forger un cercle de traders indépendants, capables d&apos;analyser le marché et d&apos;exécuter leurs décisions avec la rigueur des professionnels.</p>
            </div>
            <div className="mt-10">
              <LinkButton href="/vision" variant="outline">Découvrir notre philosophie</LinkButton>
            </div>
          </div>
        </div>
      </section>

      {/* 8b. CHIFFRES CLÉS (compteurs animés) */}
      <section className="py-20 bg-[#111114] border-y border-zinc-900">
        <div data-reveal-stagger className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 text-center">
          <div>
            <div className="text-4xl md:text-5xl font-black text-white tracking-tight"><CountUp end={997} suffix=" $" /></div>
            <div className="text-[11px] md:text-xs text-zinc-400 uppercase tracking-widest mt-2">Paiement unique</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-black text-[#C9A227] tracking-tight"><CountUp end={3} /></div>
            <div className="text-[11px] md:text-xs text-zinc-400 uppercase tracking-widest mt-2">Mois d'accompagnement</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-black text-white tracking-tight"><CountUp end={1} suffix="h" /></div>
            <div className="text-[11px] md:text-xs text-zinc-400 uppercase tracking-widest mt-2">De coaching / semaine</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-black text-[#C9A227] tracking-tight"><CountUp end={10} prefix="+" /></div>
            <div className="text-[11px] md:text-xs text-zinc-400 uppercase tracking-widest mt-2">Ans d'expérience</div>
          </div>
        </div>
      </section>

      {/* 9. LEAD CAPTURE */}
      <section className="py-24 bg-[#7A0F0F] relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 mix-blend-multiply"></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <Download className="w-12 h-12 text-white/50 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Poursuis ta réflexion.</h2>
          <p className="text-white/80 mb-4 text-lg max-w-2xl mx-auto">
            Télécharge gratuitement <strong className="text-white">&quot;L'Audit du Trader Discipliné&quot;</strong>. 10 points de contrôle non-négociables avant d'ouvrir la moindre position sur les marchés.
          </p>
          <p className="text-white/80 mb-10 text-lg max-w-2xl mx-auto">Une checklist pour évaluer ton plan de trading, ta préparation, ta gestion du risque et ta discipline d&apos;exécution.</p>

          <LeadForm />
        </div>
      </section>

      <section className="py-24 bg-[#111114] border-y border-zinc-900">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading subtitle="Ressources pédagogiques" title="Apprendre le trading : approfondis les fondamentaux." />
          <p className="text-center text-zinc-400 max-w-3xl mx-auto mb-12 text-lg">Comprendre avant d&apos;exécuter. Découvre nos articles consacrés aux piliers de la méthode KILLEURUSD.</p>
          <div data-reveal-stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {resources.map((resource) => (
              <article key={resource.href} className="card-rise bg-[#0B0B0D] border border-zinc-800 p-6 rounded-sm hover:border-[#C9A227]/40 flex flex-col gap-3">
                <h3 className="text-lg font-bold text-white">
                  <Link href={resource.href} className="hover:text-[#C9A227] transition-colors">{resource.title}</Link>
                </h3>
                <p className="text-zinc-400 leading-relaxed text-sm">{resource.description}</p>
                <Link href={resource.href} aria-label={resource.title} className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-[#C9A227]">
                  Lire l&apos;article <ArrowRight aria-hidden="true" className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <LinkButton href="/blog" variant="outline">Explorer toutes nos ressources pédagogiques</LinkButton>
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="py-24 bg-[#0B0B0D]">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeading subtitle="Réponses aux questions les plus fréquentes" title="Questions fréquentes" />
          <FaqAccordion />
        </div>
      </section>

      {/* 11. CTA FINAL */}
      <section className="py-32 bg-[#111114] border-t border-zinc-900 text-center relative">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <SectionHeading subtitle="La prochaine étape" title="Le trading n'est pas un pari. C'est une discipline." />
          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
            Si tu es résolu à cesser l&apos;improvisation, à comprendre la dynamique institutionnelle et à adopter un cadre de progression strict, ta place est ici.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <LinkButton href="/checkout" variant="primary" className="text-lg px-12 py-5">
              Accéder au programme
            </LinkButton>
            <LinkButton href="/contact" variant="outline" className="text-lg px-12 py-5 border-zinc-700">
              Contacter l'équipe
            </LinkButton>
          </div>
        </div>
      </section>
    </div>
  );
}
