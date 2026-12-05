import Link from "next/link";
import FounderCard from "../FounderCard";
import { LinkButton, SectionHeading } from "../primitives";

const headingClass = "text-white font-bold text-2xl mt-12 mb-4";
const resourceLinkClass = "text-[#C9A227] underline underline-offset-4 hover:text-white";

export default function Vision() {
  return (
    <div className="pt-32 pb-24 max-w-6xl mx-auto px-6 min-h-screen">
      <SectionHeading as="h1" subtitle="La philosophie KILLEURUSD" title="Pas de promesses. Que du terrain." />

      <div className="grid md:grid-cols-12 gap-12 mt-16">
        <div className="md:col-span-5">
          <FounderCard name="Rayane" className="sticky top-32 aspect-[3/4] rounded-sm shadow-2xl" />
        </div>

        <div className="md:col-span-7 text-zinc-400 leading-relaxed text-lg">
          <p className="text-xl text-white font-medium mb-6">
            <strong>KILLEURUSD</strong> n&apos;est pas le fruit d&apos;une volonté de vendre de la formation en trading.
          </p>
          <div className="space-y-4 mb-8">
            <p>C&apos;est la résultante d&apos;un parcours réel, forgé par le terrain, et d&apos;un rejet viscéral des illusions vendues aux débutants.</p>
            <p>Mon immersion dans les dynamiques transactionnelles a débuté très tôt.</p>
            <p>À 13 ans, j&apos;importais des produits depuis l&apos;Asie, ce qui m&apos;a brutalement confronté à l&apos;impact des devises.</p>
            <p>Le constat fut limpide : l&apos;ignorance financière se paie comptant.</p>
            <p>Cette réalité m&apos;a conduit vers le trading, amorçant plus d&apos;une décennie d&apos;étude, de tests et d&apos;exécution sur les marchés financiers.</p>
          </div>

          <section aria-labelledby="vision-diagnostic">
            <h2 id="vision-diagnostic" className={headingClass}>Le diagnostic d&apos;une industrie biaisée.</h2>
            <div className="space-y-4">
              <p>Le schéma est perpétuellement le même : des particuliers se font aspirer par la promesse de raccourcis, armés de stratégies miraculeuses et d&apos;indicateurs miracles, contournant le véritable travail de compréhension des prix.</p>
              <p>Beaucoup cherchent à apprendre le trading en accumulant des stratégies, sans construire de véritables fondations en analyse technique, en gestion du risque et en psychologie du trading.</p>
              <p>Un accident majeur à mes 18 ans a forcé ma réorientation.</p>
              <p>C&apos;est durant cette période que j&apos;ai découvert <em>Mémoires d&apos;un spéculateur</em>, consacré au parcours de Jesse Livermore.</p>
              <p>Son approche, sa gestion implacable du risque et sa résilience m&apos;ont fourni la matrice psychologique nécessaire pour aborder les marchés de manière clinique.</p>
              <p>Mon apprentissage s&apos;est prolongé avec Richard Wyckoff et Ralph Nelson Elliott.</p>
              <p>Mais la théorie sans confrontation au marché est stérile.</p>
              <p>Ces fondements ont été digérés, éprouvés en temps réel et synthétisés pour créer ma propre méthodologie.</p>
            </div>

            <blockquote className="bg-[#111114] border-l-4 border-[#C9A227] p-8 my-10">
              <p className="text-white text-xl font-bold italic m-0">
                « Ce qui différencie un professionnel d&apos;un amateur n&apos;est pas la motivation initiale. C&apos;est la capacité à exécuter un plan ennuyeux avec une précision mathématique. »
              </p>
            </blockquote>
          </section>

          <section aria-labelledby="vision-vocation">
            <h2 id="vision-vocation" className={headingClass}>La vocation de KILLEURUSD.</h2>
            <div className="space-y-4">
              <p>L&apos;écosystème KILLEURUSD comble un vide majeur : l&apos;absence d&apos;un cadre strict.</p>
              <p>Nous enseignons une lecture institutionnelle du marché fondée sur le Price Action, assortie d&apos;une logique de gestion du risque asymétrique.</p>
              <p>Depuis 2019, mon objectif est la transmission de cette méthode.</p>
              <p>Je ne cherche pas à créer de dépendance via des signaux.</p>
              <p>Je forme des opérateurs lucides, méthodiques, capables de construire leurs propres analyses et de traiter la spéculation avec le sérieux d&apos;une activité professionnelle.</p>
              <p>Les techniques enseignées reposent sur les dynamiques fondamentales de la liquidité, de la structure du marché et de l&apos;offre et de la demande, étudiées depuis plus d&apos;un siècle.</p>
              <p>Ce n&apos;est ni une mode, ni une faille algorithmique.</p>
              <p>C&apos;est un métier qui exige de la préparation, de la discipline et une compréhension du risque.</p>
            </div>
          </section>

          <section aria-labelledby="vision-apprentissage">
            <h2 id="vision-apprentissage" className={headingClass}>Ma vision de l&apos;apprentissage du trading.</h2>
            <div className="space-y-4">
              <p>Apprendre à lire le marché ne suffit pas.</p>
              <p>Il faut aussi apprendre à construire un plan de trading, à encadrer son risque et à respecter ses décisions lorsque l&apos;incertitude prend le dessus.</p>
              <p>C&apos;est pourquoi la méthode KILLEURUSD repose sur trois dimensions indissociables :</p>
              <ul className="list-disc space-y-3 pl-6 marker:text-[#C9A227]">
                <li><strong className="text-white">Le Price Action et l&apos;analyse technique</strong>, pour comprendre les mouvements du prix et la structure du marché.</li>
                <li><strong className="text-white">La gestion du risque et le money management</strong>, pour encadrer son exposition financière.</li>
                <li><strong className="text-white">La psychologie du trading</strong>, pour construire une discipline d&apos;exécution cohérente.</li>
              </ul>
              <p>Le coaching trading individuel permet de confronter ces connaissances à ta pratique, d&apos;identifier tes erreurs et de travailler progressivement vers l&apos;autonomie.</p>
              <p>L&apos;objectif n&apos;est pas de penser à ta place.</p>
              <p>C&apos;est de t&apos;apprendre à construire ton propre raisonnement.</p>
              <p>Pour approfondir les fondements de cette approche, découvre nos ressources pédagogiques :</p>
              <ul className="list-disc space-y-3 pl-6 marker:text-[#C9A227]">
                <li><Link href="/blog/mecanique-price-action-institutionnel" className={resourceLinkClass}>Comprendre le Price Action institutionnel</Link></li>
                <li><Link href="/blog/gestion-du-risque-la-variable-que-tu-controles" className={resourceLinkClass}>Les principes de la gestion du risque en trading</Link></li>
                <li><Link href="/blog/routine-execution-impermeable" className={resourceLinkClass}>Construire une routine et un plan de trading</Link></li>
              </ul>
            </div>
          </section>

          <div className="mt-8 space-y-4">
            <p>L&apos;approche est aride.</p>
            <p>Elle exige de la remise en question, du travail et de la résilience face aux pertes éventuelles de capital.</p>
            <p>Elle ne garantit aucun résultat financier.</p>
            <p>Mais elle fournit un cadre pour celui qui souhaite apprendre le trading avec sérieux, méthode et autonomie.</p>
          </div>

          <div className="mt-16 pt-8 border-t border-zinc-800">
            <p className="text-white font-bold mb-8">Si tu es résolu à intégrer ce standard d&apos;exigence et à abandonner les illusions, tu es au bon endroit.</p>
            <LinkButton href="/#programme">Découvrir la formation et le coaching individuel</LinkButton>
          </div>
        </div>
      </div>
    </div>
  );
}
