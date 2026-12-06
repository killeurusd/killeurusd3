"use client";

import { useState } from "react";
import type { Block } from "./articles";

type Weeks = Extract<Block, { t: "learningPlan" }>["weeks"];

const buttonClass = "rounded-sm border border-zinc-700 px-3 py-2 text-sm font-bold text-white hover:border-[#C9A227] focus-visible:outline focus-visible:outline-[#C9A227] disabled:opacity-40";

export default function LearningPlan({ weeks }: { weeks: Weeks }) {
  const [active, setActive] = useState(0);
  const [done, setDone] = useState<Set<string>>(() => new Set());
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "manual">("idle");
  const week = weeks[active];
  const total = weeks.reduce((count, item) => count + item.items.length, 0);
  const percent = Math.round(done.size / total * 100);
  const countWeek = (items: string[]) => items.filter((item) => done.has(item)).length;
  const report = [
    `Mes 30 premiers jours de trading — ${done.size}/${total} — ${percent} %`,
    ...weeks.map(({ title, items }) => [
      title,
      ...items.map((item) => `[${done.has(item) ? "x" : " "}] ${item}`),
    ].join("\n")),
  ].join("\n\n");

  function toggle(item: string, value: boolean) {
    setDone((previous) => {
      const updated = new Set(previous);
      if (value) updated.add(item);
      else updated.delete(item);
      return updated;
    });
    setCopyStatus("idle");
  }

  function reset() {
    setDone(new Set());
    setActive(0);
    setCopyStatus("idle");
  }

  async function copyReport() {
    try {
      await navigator.clipboard.writeText(report);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("manual");
    }
  }

  return (
    <section className="my-8 rounded-sm border border-zinc-800 bg-[#111114] p-4 text-base sm:p-6" aria-labelledby="beginner-plan-title">
      <h3 id="beginner-plan-title" className="mb-2 text-xl font-bold text-white">Mes 30 premiers jours de trading</h3>
      <p className="mb-4 text-sm text-zinc-400">20 objectifs pour structurer ton apprentissage.</p>
      <p aria-live="polite" className="mb-2 text-sm font-bold text-white">Progression générale : {done.size}/{total} — {percent} %</p>
      <progress className="block h-3 w-full accent-[#C9A227]" aria-label="Progression générale" max={total} value={done.size} />
      <div role="group" aria-label="Choisir la semaine" className="my-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {weeks.map(({ items }, index) => (
          <button key={index} type="button" className={`${buttonClass} aria-pressed:border-[#C9A227] aria-pressed:text-[#C9A227]`}
            aria-pressed={active === index} aria-controls="beginner-plan-week" onClick={() => setActive(index)}>
            Semaine {index + 1} · {countWeek(items)}/{items.length}
          </button>
        ))}
      </div>
      <fieldset id="beginner-plan-week" className="border-t border-zinc-800 pt-2">
        <legend className="pr-3 text-sm font-bold text-white">{week.title}</legend>
        <p className="mb-1 text-xs text-zinc-400">Objectifs de la semaine : {countWeek(week.items)}/{week.items.length}</p>
        <div className="space-y-1">
          {week.items.map((item) => (
            <label key={item} className="flex cursor-pointer items-start gap-3 py-1.5 text-sm focus-within:text-white">
              <input type="checkbox" checked={done.has(item)} onChange={(e) => toggle(item, e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 accent-[#C9A227] focus-visible:outline focus-visible:outline-[#C9A227]" />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className={buttonClass} disabled={active === 0} onClick={() => setActive(active - 1)}>Précédent</button>
        <button type="button" className={buttonClass} disabled={active === weeks.length - 1} onClick={() => setActive(active + 1)}>Suivant</button>
        <button type="button" className={buttonClass} onClick={reset}>Réinitialiser</button>
        <button type="button" className={buttonClass} onClick={copyReport}>Copier mon bilan</button>
      </div>
      <p role="status" className="mt-2 text-sm text-[#C9A227]">
        {copyStatus === "copied" && "Bilan copié."}
        {copyStatus === "manual" && "La copie automatique est indisponible. Tu peux sélectionner et copier ton bilan ci-dessous."}
      </p>
      {copyStatus === "manual" && (
        <textarea readOnly value={report} aria-label="Bilan à copier" rows={6}
          className="mt-2 w-full min-w-0 rounded-sm border border-zinc-700 bg-[#0B0B0D] p-2 text-sm" />
      )}
      <p className="mt-3 text-sm text-zinc-400">Ce parcours mesure uniquement la complétion d&apos;objectifs pédagogiques déclarés. Il ne valide pas une aptitude à trader ni une capacité à obtenir des résultats financiers.</p>
    </section>
  );
}
