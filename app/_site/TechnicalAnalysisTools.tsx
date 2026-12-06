"use client";

import { useState } from "react";

const bullish = { open: "1,0850", high: "1,0900", low: "1,0830", close: "1,0880" };
const presets = [
  ["Haussière", bullish],
  ["Baissière", { ...bullish, open: bullish.close, close: bullish.open }],
  ["Doji", { ...bullish, close: bullish.open }],
] as const;
const fields = [["open", "Ouverture (Open)"], ["high", "Plus haut (High)"], ["low", "Plus bas (Low)"], ["close", "Clôture (Close)"]] as const;
const panel = "my-8 rounded-sm border border-zinc-800 bg-[#111114] p-4 text-base sm:p-6";
const field = "mt-1 w-full min-w-0 rounded-sm border border-zinc-700 bg-[#0B0B0D] px-3 py-2 text-white focus:border-[#C9A227] focus-visible:outline focus-visible:outline-[#C9A227]";
const action = "rounded-sm border border-zinc-700 px-3 py-2 text-sm font-bold text-white hover:border-[#C9A227] focus-visible:outline focus-visible:outline-[#C9A227] disabled:opacity-40";
const fmt = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 4 });

function priceTicks(raw: string) {
  const match = raw.trim().match(/^(\d{0,6})(?:[.,](\d{0,8}))?$/);
  if (!match || !(match[1] || match[2])) return null;
  const ticks = Number(match[1]) * 100_000_000 + Number((match[2] || "").padEnd(8, "0"));
  return ticks > 0 ? ticks : null;
}

function candleMetrics(values: typeof bullish) {
  const open = priceTicks(values.open);
  const high = priceTicks(values.high);
  const low = priceTicks(values.low);
  const close = priceTicks(values.close);
  if (open === null || high === null || low === null || close === null) return { error: "Renseigne quatre prix strictement positifs." };
  if (high < Math.max(open, close)) return { error: "Le plus haut doit atteindre ou dépasser l’ouverture et la clôture." };
  if (low > Math.min(open, close)) return { error: "Le plus bas doit être inférieur ou égal à l’ouverture et à la clôture." };
  const top = Math.max(open, close);
  const bottom = Math.min(open, close);
  const range = high - low;
  return { open, high, low, close, top, bottom, range };
}

export function CandleSimulator() {
  const [values, setValues] = useState(bullish);
  const c = candleMetrics(values);
  const result = "error" in c ? null : c;
  const y = (price: number) => !result || result.range === 0 ? 90 : 22 + (result.high - price) / result.range * 136;
  const kind = result && (result.close > result.open ? "Haussière" : result.close < result.open ? "Baissière" : "Neutre (Doji)");
  const color = !result || result.close === result.open ? "#D4D4D8" : result.close > result.open ? "#75D6A5" : "#F38C85";
  const label = (ticks: number) => fmt.format(ticks / 10_000) + " pips";
  return (
    <section className={panel} aria-labelledby="candle-simulator-title">
      <h3 id="candle-simulator-title" className="mb-2 text-xl font-bold text-white">Construis ton chandelier japonais</h3>
      <p className="mb-4 text-sm text-zinc-400">Modifie les prix fictifs d&apos;une bougie EUR/USD.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {fields.map(([key, name]) => (
          <label key={key} className="min-w-0 text-sm">
            {name}
            <input inputMode="decimal" maxLength={16} className={field} value={values[key]}
              onChange={(e) => setValues({ ...values, [key]: e.target.value })} />
          </label>
        ))}
      </div>
      <div className="my-4 flex flex-wrap gap-2">
        {presets.map(([name, preset]) => <button key={name} type="button" className={action} onClick={() => setValues(preset)}>{name}</button>)}
        <button type="button" className={action} onClick={() => setValues(bullish)}>Réinitialiser</button>
      </div>
      <div aria-live="polite">
        {result ? (
          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <svg viewBox="0 0 220 180" role="img" aria-label={"Chandelier EUR/USD fictif : " + kind} className="h-auto w-full max-w-[260px] rounded-sm bg-[#0B0B0D]">
              <path d="M25 22H195 M25 90H195 M25 158H195" stroke="#27272A" />
              <line x1="110" y1={y(result.high)} x2="110" y2={y(result.low)} stroke={color} strokeWidth="2" />
              {result.top === result.bottom
                ? <line x1="80" y1={y(result.top)} x2="140" y2={y(result.top)} stroke={color} strokeWidth="2" />
                : <rect x="80" y={y(result.top)} width="60" height={Math.max(1, y(result.bottom) - y(result.top))} fill={color} />}
            </svg>
            <dl className="space-y-2 text-sm">
              <div><dt>Type de bougie</dt><dd className="font-bold text-white">{kind}</dd></div>
              <div><dt>Corps</dt><dd className="font-bold text-white">{label(result.top - result.bottom)}</dd></div>
              <div><dt>Mèche supérieure</dt><dd className="font-bold text-white">{label(result.high - result.top)}</dd></div>
              <div><dt>Mèche inférieure</dt><dd className="font-bold text-white">{label(result.bottom - result.low)}</dd></div>
              <div><dt>Amplitude totale</dt><dd className="font-bold text-white">{label(result.range)}</dd></div>
            </dl>
          </div>
        ) : <p className="text-sm text-[#C9A227]">{"error" in c && c.error}</p>}
      </div>
      <p className="mt-4 text-sm text-zinc-400">Simulation pédagogique utilisant la convention de 0,0001 par pip sur EUR/USD. Elle ne prédit pas l&apos;évolution du prix.</p>
    </section>
  );
}

const questions = [
  { title: "Quand une bougie est-elle haussière ?", options: ["Quand sa clôture est supérieure à son ouverture.", "Quand sa mèche inférieure est absente.", "Quand son plus haut dépasse sa clôture."], correct: 0, reason: "Le sens de la bougie dépend de la comparaison entre sa clôture et son ouverture." },
  { title: "Quelle durée représente une bougie H4 ?", options: ["Une heure.", "Quatre heures.", "Quatre journées."], correct: 1, reason: "H4 agrège quatre heures de cotation dans une seule bougie." },
  { title: "Que désigne une résistance ?", options: ["Un prix que le marché ne peut jamais dépasser.", "Une zone où le prix a déjà rencontré des réactions vendeuses.", "Le prix d’ouverture de la dernière bougie."], correct: 1, reason: "Une résistance est une zone de réaction possible. Elle peut être traversée." },
  { title: "Qu’indiquent les extrémités des mèches ?", options: ["Le plus haut et le plus bas atteints pendant la période.", "L’ouverture et la clôture.", "Le volume des achats et des ventes."], correct: 0, reason: "Les mèches indiquent la plage de prix parcourue au-delà du corps." },
  { title: "Combien de bougies M15 composent une heure complète ?", options: ["Deux.", "Trois.", "Quatre."], correct: 2, reason: "Quatre périodes consécutives de quinze minutes forment une heure." },
  { title: "Que peut illustrer un double sommet ?", options: ["Une garantie de hausse.", "Un retournement baissier potentiel, selon le contexte.", "La valeur du pip."], correct: 1, reason: "Deux sommets proches peuvent suggérer un retournement. La figure peut aussi échouer." },
  { title: "Sur quoi le Price Action se concent-t-il principalement ?", options: ["La lecture directe des mouvements du prix.", "Les seuls résultats financiers d’une entreprise.", "La multiplication des indicateurs."], correct: 0, reason: "Le Price Action s’appuie d’abord sur le prix, sa structure et ses réactions." },
  { title: "L’analyse technique permet-elle de connaître le prochain mouvement avec certitude ?", options: ["Oui, avec suffisamment d’indicateurs.", "Oui, sur une unité de temps longue.", "Non, elle permet de formuler des hypothèses."], correct: 2, reason: "L’analyse organise l’observation et les scénarios. Elle ne supprime pas l’incertitude." },
];

export function TechnicalAnalysisQuiz() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);
  const question = questions[index];
  const answer = answers[index];
  const completed = Object.keys(answers).length;
  const score = questions.filter(({ correct }, i) => answers[i] === correct).length;

  return (
    <section className={panel} aria-labelledby="technical-quiz-title">
      <h3 id="technical-quiz-title" className="mb-2 text-xl font-bold text-white">Teste tes connaissances en analyse technique</h3>
      <p className="mb-4 text-sm text-zinc-400">Ce questionnaire mesure uniquement la compréhension des notions présentées. Il ne valide pas une aptitude à trader avec du capital réel.</p>
      <p className="mb-1 text-sm font-bold text-white" aria-live="polite">{completed}/{questions.length} questions répondues</p>
      <progress className="mb-4 block h-3 w-full accent-[#C9A227]" aria-label="Progression du quiz" value={completed} max={questions.length} />
      {finished ? (
        <p role="status" className="my-3 text-lg font-bold text-[#C9A227]">Résultat : {score}/{questions.length} bonnes réponses.</p>
      ) : (
        <>
          <fieldset>
            <legend className="mb-2 font-bold text-white">{index + 1}. {question.title}</legend>
            <div className="space-y-2">
              {question.options.map((option, i) => (
                <label key={option} className="flex items-start gap-3 rounded-sm border border-zinc-800 p-3 text-sm focus-within:border-[#C9A227]">
                  <input type="radio" name="technical-quiz-choice" className="mt-1 shrink-0 accent-[#C9A227]" checked={answer === i}
                    onChange={() => setAnswers({ ...answers, [index]: i })} />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div aria-live="polite">
            {answer !== undefined && (
              <p className="mt-3 text-sm text-zinc-300">
                <strong className="text-[#C9A227]">{answer === question.correct ? "Bonne réponse." : "Réponse incorrecte."}</strong>{" "}
                {question.reason}
              </p>
            )}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className={action} disabled={index === 0} onClick={() => setIndex(index - 1)}>Précédent</button>
            {index < questions.length - 1
              ? <button type="button" className={action} disabled={answer === undefined} onClick={() => setIndex(index + 1)}>Suivant</button>
              : <button type="button" className={action} disabled={completed < questions.length} onClick={() => setFinished(true)}>Voir mon résultat</button>}
          </div>
        </>
      )}
      <button type="button" className={`${action} mt-3`} onClick={() => { setAnswers({}); setIndex(0); setFinished(false); }}>Réinitialiser</button>
    </section>
  );
}
