"use client";

import { useState } from "react";
import type { Block } from "./articles";

type Groups = Extract<Block, { t: "checklist" }>["groups"];

const actionClass = "rounded-sm border border-zinc-700 px-3 py-2 text-sm font-bold text-white hover:border-[#C9A227] focus-visible:outline focus-visible:outline-[#C9A227]";

export default function RoutineChecklist({ groups }: { groups: Groups }) {
  const [checked, setChecked] = useState<Set<string>>(() => new Set());
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "manual">("idle");
  const total = groups.reduce((count, group) => count + group.items.length, 0);
  const completed = checked.size;
  const percent = Math.round(completed / total * 100);
  const report = [
    `Ma routine de trading — ${completed}/${total} — ${percent} %`,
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

  async function copyReport() {
    try {
      await navigator.clipboard.writeText(report);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("manual");
    }
  }

  return (
    <section className="my-8 rounded-sm border border-zinc-800 bg-[#111114] p-4 text-base sm:p-6" aria-labelledby="routine-checklist-title">
      <h3 id="routine-checklist-title" className="mb-2 text-xl font-bold text-white">Ma routine de trading</h3>
      <p className="mb-4 text-sm text-zinc-400">10 points de contrôle pour examiner la qualité de ta session.</p>
      <div className="mb-5">
        <p aria-live="polite" className="mb-2 text-sm font-semibold text-white">
          Points de contrôle complétés : {completed}/{total} — {percent} %
        </p>
        <progress aria-label="Progression de la checklist" value={completed} max={total} className="block h-3 w-full accent-[#C9A227]" />
      </div>
      <div className="space-y-5">
        {groups.map(({ title, items }) => (
          <fieldset key={title} className="border-t border-zinc-800 pt-2">
            <legend className="pr-3 text-sm font-bold text-white">{title} · {items.filter((item) => checked.has(item)).length}/{items.length}</legend>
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
        <button type="button" className={actionClass} onClick={() => { setChecked(new Set()); setCopyStatus("idle"); }}>Réinitialiser</button>
        <button type="button" className={actionClass} onClick={copyReport}>Copier mon bilan</button>
      </div>
      <p role="status" className="mt-2 text-sm text-[#C9A227]">
        {copyStatus === "copied" && "Bilan copié."}
        {copyStatus === "manual" && "La copie automatique est indisponible. Tu peux sélectionner et copier ton bilan ci-dessous."}
      </p>
      {copyStatus === "manual" && (
        <textarea readOnly value={report} aria-label="Bilan à copier" rows={6}
          className="mt-2 w-full min-w-0 rounded-sm border border-zinc-700 bg-[#0B0B0D] p-2 text-sm" />
      )}
      <p className="mt-3 text-sm text-zinc-400">Cet outil permet d&apos;examiner la complétion de ta routine. Il ne garantit aucun résultat financier et ne constitue pas un signal d&apos;entrée en position.</p>
    </section>
  );
}
