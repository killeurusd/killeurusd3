"use client";

import Link from "next/link";
import { ChevronRight, Users } from "lucide-react";
import { Button } from "../ui";
import { LinkButton } from "../primitives";
import { PATHS } from "../nav";
import { useGo } from "../useGo";
import { AUTHOR, type Block, type Article as ArticleType } from "../articles";
import { DrawdownCalculator, PositionSizeCalculator } from "../RiskCalculators";
import FaqAccordion from "../FaqAccordion";
import RoutineChecklist from "../RoutineChecklist";
import PsychologyAssessment from "../PsychologyAssessment";
import LearningPlan from "../LearningPlan";
import { ForexPipCalculator, ForexSpreadCalculator } from "../ForexCalculators";
import { CandleSimulator, TechnicalAnalysisQuiz } from "../TechnicalAnalysisTools";

const calculators = {
  position: PositionSizeCalculator,
  drawdown: DrawdownCalculator,
  pips: ForexPipCalculator,
  spread: ForexSpreadCalculator,
};

export default function Article({ article }: { article: ArticleType }) {
  const navigate = useGo();

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-3xl mx-auto px-6">
        <Link href={PATHS.blog} className="flex items-center text-zinc-400 hover:text-white transition-colors text-sm font-bold uppercase tracking-wider mb-12">
          <ChevronRight className="w-4 h-4 mr-1 rotate-180" /> Retour aux articles
        </Link>

        <div className="mb-12">
          <span className="text-[#C9A227] font-bold tracking-wider uppercase text-xs block mb-4">{article.categoryLabel ?? article.category} • {article.readTime} de lecture</span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-8">{article.title}</h1>
          <div className="flex items-center border-b border-zinc-800 pb-8">
            <div className="w-10 h-10 bg-zinc-800 rounded-full mr-4 flex items-center justify-center text-zinc-400"><Users size={20} aria-hidden /></div>
            <div>
              <div className="text-white font-bold text-sm">
                {article.author ? (
                  <Link href={article.author.href} className="hover:text-[#C9A227]">{article.author.name}</Link>
                ) : AUTHOR}
              </div>
              <div className="text-zinc-400 text-xs">FONDATEUR &amp; HEAD TRADER{article.dateLabel && <> · <time dateTime={article.date || undefined}>{article.dateLabel}</time></>}</div>
            </div>
          </div>
        </div>

        {article.cover && (
          <img src={article.cover} alt="" className="w-full h-auto rounded-sm border border-zinc-800 mb-12" />
        )}

        <div className="max-w-none text-zinc-300 leading-relaxed text-lg">
          <ArticleBlocks blocks={article.blocks} />
        </div>

        {article.cta ? (
          <>
            <section className="mt-16 bg-gradient-to-br from-[#0B0B0D] to-[#111114] border border-zinc-800 p-6 sm:p-8 rounded-sm text-center">
              <h2 className="text-xl font-bold text-white mb-4">{article.cta.title}</h2>
              <div className="text-zinc-400 text-sm space-y-3 mb-6 max-w-lg mx-auto">
                {article.cta.paragraphs.map((paragraph) => typeof paragraph === "string" ? <p key={paragraph}>{paragraph}</p> : (
                  <ul key={paragraph.items[0]} className="mx-auto w-fit list-disc space-y-1 pl-5 text-left">
                    {paragraph.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                ))}
              </div>
              <div className="flex flex-col items-center gap-3">
                {article.cta.links.map(({ href, label }, index) => (
                  <LinkButton key={href} href={href} variant={index === 0 ? "primary" : "outline"}>{label}</LinkButton>
                ))}
              </div>
            </section>
            {article.cta.back && <Link href={article.cta.back.href} className="mt-8 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white">
              <ChevronRight aria-hidden className="w-4 h-4 rotate-180" />
              {article.cta.back.label}
            </Link>}
          </>
        ) : (
          <div className="mt-16 bg-gradient-to-br from-[#0B0B0D] to-[#111114] border border-zinc-800 p-8 rounded-sm text-center">
            <h3 className="text-xl font-bold text-white mb-4">Prêt à imposer ta rigueur au marché ?</h3>
            <p className="text-zinc-400 text-sm mb-6 max-w-md mx-auto">Rejoins l'écosystème KILLEURUSD et déploie une gestion asymétrique de ton portefeuille.</p>
            <Button onClick={() => navigate("checkout")}>Accéder au programme</Button>
          </div>
        )}
        {article.afterCta && (
          <div className="max-w-none text-zinc-300 leading-relaxed text-lg">
            <ArticleBlocks blocks={article.afterCta} />
          </div>
        )}
      </div>
    </div>
  );
}

function ArticleBlocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, i) => {
    if (b.t === "lead") return <p key={i} className="text-xl text-white font-medium mb-8">{b.text}</p>;
    if (b.t === "h2") return <h2 key={i} id={b.id} className="scroll-mt-36 text-2xl font-bold text-white mt-12 mb-6">{b.text}</h2>;
    if (b.t === "h3") return <h3 key={i} className="text-xl font-bold text-white mt-8 mb-4">{b.text}</h3>;
    if (b.t === "list") return (
      <ul key={i} className="list-disc space-y-2 pl-6 mb-6 marker:text-[#C9A227]">
        {b.items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    );
    if (b.t === "links") return (
      <ul key={i} className="list-disc space-y-2 pl-6 mb-6 marker:text-[#C9A227]">
        {b.items.map(({ href, label }) => (
          <li key={href}><Link href={href} className="text-[#C9A227] underline underline-offset-4 hover:text-white">{label}</Link></li>
        ))}
      </ul>
    );
    if (b.t === "linkedParagraph") return (
      <p key={i} className="mb-6">
        {b.before}<Link href={b.link.href} className="text-[#C9A227] underline underline-offset-4 hover:text-white">{b.link.label}</Link>{b.after}
      </p>
    );
    if (b.t === "table") return (
      <div key={i} tabIndex={0} role="region" aria-label={b.label}
        className="mb-6 overflow-x-auto rounded-sm border border-zinc-800 focus-visible:outline focus-visible:outline-[#C9A227]">
        <table className="w-full min-w-[22rem] text-sm">
          <thead className="bg-[#111114] text-white">
            <tr>{b.headers.map((header) => <th key={header} scope="col" className="px-3 py-3 text-left">{header}</th>)}</tr>
          </thead>
          <tbody>
            {b.rows.map(([heading, ...cells]) => (
              <tr key={heading} className="border-t border-zinc-800">
                <th scope="row" className="px-3 py-2 text-left font-medium">{heading}</th>
                {cells.map((cell, index) => <td key={b.headers[index + 1]} className="whitespace-nowrap px-3 py-2 tabular-nums">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
    if (b.t === "toc") return (
      <nav key={i} aria-label="Sommaire du guide" className="mb-8 rounded-sm border border-zinc-800 bg-[#111114] p-4 text-base sm:p-5">
        <ol className="list-decimal space-y-2 pl-6 sm:grid sm:grid-cols-2 sm:gap-x-6 marker:text-[#C9A227]">
          {b.items.map(({ href, label }) => (
            <li key={href}><a className="text-[#C9A227] underline underline-offset-4 hover:text-white" href={href}>{label}</a></li>
          ))}
        </ol>
      </nav>
    );
    if (b.t === "guideCards") return (
      <div key={i} className="my-6 rounded-sm border border-zinc-800 bg-[#111114] p-4 sm:p-5">
        <h3 className="mb-3 text-lg font-bold text-white">{b.label}</h3>
        <ol className="grid list-decimal gap-2 pl-5 text-base sm:grid-cols-2 sm:gap-x-6 marker:font-bold marker:text-[#C9A227]">
          {b.items.map(({ title, href }) => (
            <li key={title}>
              {href ? <Link className="text-[#C9A227] underline underline-offset-4 hover:text-white" href={href}>{title}</Link> : title}
            </li>
          ))}
        </ol>
      </div>
    );
    if (b.t === "learningPlan") return <LearningPlan key={i} weeks={b.weeks} />;
    if (b.t === "technicalExercise") {
      return b.kind === "candle" ? <CandleSimulator key={i} /> : <TechnicalAnalysisQuiz key={i} />;
    }
    if (b.t === "gallery") return (
      <div key={i} role="group" aria-label={b.label} className="my-8 grid gap-4 sm:grid-cols-2">
        {b.items.map(({ src, title, caption }) => (
          <figure key={src} className="overflow-hidden rounded-sm border border-zinc-800 bg-[#111114]">
            <img src={src} width={320} height={180} alt="" loading="lazy" className="h-auto w-full" />
            <figcaption className="space-y-1 px-4 pb-4 text-sm">
              <p className="font-bold text-white">{title}</p>
              <p className="text-zinc-400">{caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    );
    if (b.t === "download") return (
      <section key={i} className="my-10 rounded-sm border border-[#C9A227]/40 bg-[#111114] p-4 text-base sm:p-6">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#C9A227]">Ressource gratuite</p>
        <h2 className="mb-4 text-2xl font-bold text-white">Apprendre le trading : télécharge ton guide PDF gratuit.</h2>
        <p className="mb-3">{b.paragraphs[0]}</p>
        <p className="mb-2">{b.paragraphs[1]}</p>
        <ul className="mb-3 list-disc space-y-1 pl-5 marker:text-[#C9A227]">
          {b.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="mb-4">{b.paragraphs[2]}</p>
        <a href={b.link.href} download className="inline-flex rounded-sm bg-[#C9A227] px-4 py-2 text-sm font-bold text-[#0B0B0D] hover:bg-[#E2BD50] focus-visible:outline focus-visible:outline-[#C9A227]">{b.link.label}</a>
      </section>
    );
    if (b.t === "calculator") {
      const Calculator = calculators[b.kind];
      return <Calculator key={i} />;
    }
    if (b.t === "timeline") return (
      <ol key={i} aria-label="Organisation d’une session de trading" className="mb-8 space-y-4 border-l border-[#C9A227]/40 pl-4 sm:pl-6">
        {b.steps.map(({ title, phase, duration, items }) => (
          <li key={title} className="rounded-sm border border-zinc-800 bg-[#111114] p-4 sm:p-5">
            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#C9A227]">{phase}</p>
            <h3 className="mb-2 text-lg font-bold text-white">{title}</h3>
            <p className="mb-3 text-sm text-zinc-400">{duration}</p>
            <ul className="list-disc space-y-1 pl-5 text-base marker:text-[#C9A227]">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    );
    if (b.t === "checklist") return <RoutineChecklist key={i} groups={b.groups} />;
    if (b.t === "assessment") return <PsychologyAssessment key={i} groups={b.groups} />;
    if (b.t === "comparison") return (
      <figure key={i} className="my-8">
        <div className="grid gap-4 sm:grid-cols-2">
          {b.columns.map(({ title, items }) => (
            <section key={title} className="rounded-sm border border-zinc-800 bg-[#111114] p-4 sm:p-5">
              <h3 className="mb-3 text-lg font-bold text-white">{title}</h3>
              <ol className="list-decimal space-y-1 pl-5 text-base marker:text-[#C9A227]">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ol>
            </section>
          ))}
        </div>
        <figcaption className="mt-3 text-center text-sm text-zinc-400">Comparaison pédagogique de deux modes d’exécution, sans garantie de résultat financier.</figcaption>
      </figure>
    );
    if (b.t === "faq") return <FaqAccordion key={i} items={b.items} idPrefix={b.idPrefix ?? "routine-faq"} />;
    if (b.t === "quote") return (
      <div key={i} className="bg-[#111114] border-l-4 border-[#7A0F0F] p-6 my-10">
        <p className="font-bold text-white m-0">&quot;{b.text}&quot;</p>
      </div>
    );
    if (b.t === "image") return (
      <figure key={i} className="my-10">
        <img src={b.src} alt={b.alt || ""} width={b.width} height={b.height} loading="lazy" className="w-full h-auto rounded-sm border border-zinc-800" />
        {b.caption && <figcaption className="text-center text-zinc-500 text-xs mt-3 uppercase tracking-wider">{b.caption}</figcaption>}
      </figure>
    );
    return <p key={i} className="mb-6">{b.text}</p>;
  });
}
