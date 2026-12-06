"use client";

import { useState } from "react";
import type { Block } from "./articles";

type Groups = Extract<Block, { t: "assessment" }>["groups"];

const actionClass = "rounded-sm border border-zinc-700 px-3 py-2 text-sm font-bold text-white hover:border-[#C9A227] focus-visible:outline focus-visible:outline-[#C9A227]";

export default function PsychologyAssessment({ groups }: { groups: Groups }) {
  const [checked, setChecked] = useState<Set<string>>(() => new Set());
  const [examined, setExamined] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "manual">("idle");

  const observations = groups.map((group) => ({
    ...group,
    count: group.items.filter((item) => checked.has(item)).length,
  })).filter((group) => group.count > 0);

  const report = [
    "Mes observations — Psychologie du trading",
    ...groups.map(({ title, items }) => [
      title,
      ...items.map((item) => `[${checked.has(item) ? "x" : " "}] ${item}`),
    ].join("\n")),
  ].join("\n\n");

  function toggle(item: string, value: boolean) {
    setChecked((previous) => {
      const next = new Set(previous);
      if (value) next.add(item);
      else next.delete(item);
      return next;
    });
    setCopyStatus("idle");
  }

  function reset() {
    setChecked(new Set());
    setExamined(false);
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
    <section className="my-8 rounded-sm border border-zinc-800 bg-[#111114] p-4 text-base sm:p-6" aria-labelledby="psychology-assessment-title">
      <h3 id="psychology-assessment-title" className="mb-2 text-xl font-bold text-white">Analyse tes habitudes de trading</h3>
      <p className="mb-4 text-sm text-zinc-400">Coche les comportements que tu as observés lors de tes dernières sessions.</p>
      <div className="space-y-5">
        {groups.map(({ title, items }) => (
          <fieldset key={title} className="border-t border-zinc-800 pt-2">
            <legend className="pr-3 text-sm font-bold text-white">{title}</legend>
            <div className="space-y-1">
              {items.map((item) => (
                <label key={item} className="flex cursor-pointer items-start gap-3 rounded-sm py-1.5 text-sm focus-within:text-white">
                  <input type="checkbox" checked={checked.has(item)} onChange={(e) => toggle(item, e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#C9A227] focus-visible:outline focus-visible:outline-[#C9A227]" />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" className={actionClass} onClick={() => setExamined(true)}>Examiner mes comportements</button>
        <button type="button" className={actionClass} onClick={reset}>Réinitialiser</button>
        <button type="button" className={actionClass} onClick={copyReport}>Copier mon bilan</button>
      </div>
      <div aria-live="polite">
        {examined && (
          <div className="mt-4 border-t border-zinc-800 pt-3 text-sm">
            {observations.length === 0 ? (
              <p>Aucun comportement n&apos;a été sélectionné. Cela ne permet pas de conclure à l&apos;absence de difficultés ni à la qualité de ta stratégie.</p>
            ) : (
              <dl className="space-y-3">
                {observations.map(({ title, count, reflection }) => (
                  <div key={title}>
                    <dt className="font-bold text-[#C9A227]">{title} · {count} {count === 1 ? "observation" : "observations"}</dt>
                    <dd>{reflection}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )}
      </div>
      <p role="status" className="mt-2 text-sm text-[#C9A227]">
        {copyStatus === "copied" && "Bilan copié."}
        {copyStatus === "manual" && "La copie automatique est indisponible. Tu peux sélectionner et copier ton bilan ci-dessous."}
      </p>
      {copyStatus === "manual" && (
        <textarea readOnly value={report} aria-label="Bilan à copier" rows={6}
          className="mt-2 w-full min-w-0 rounded-sm border border-zinc-700 bg-[#0B0B0D] p-2 text-sm" />
      )}
      <p className="mt-3 text-sm text-zinc-400">Outil de réflexion personnelle, sans valeur diagnostique. Aucune probabilité de réussite financière ne peut être déduite des réponses.</p>
    </section>
  );
}
