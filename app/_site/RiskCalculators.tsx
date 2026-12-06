"use client";

import { useState } from "react";

const example = { currency: "USD", capital: "10000", risk: "1", stop: "20", pip: "10", step: "0.01" };
const steps = { "0.001": BigInt(1000), "0.01": BigInt(100), "0.1": BigInt(10) };
type Step = keyof typeof steps;

const scale = BigInt(10) ** BigInt(12);
const field = "mt-1 w-full min-w-0 rounded-sm border border-zinc-700 bg-[#0B0B0D] px-3 py-2 text-white focus:border-[#C9A227] focus-visible:outline focus-visible:outline-[#C9A227]";
const panel = "my-8 rounded-sm border border-zinc-800 bg-[#111114] p-4 text-base sm:p-6";
const fraction = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 4 });

function toTicks(raw: string): bigint | null {
  const match = raw.trim().match(/^(\d{0,18})(?:[.,](\d{0,12}))?$/);
  if (!match || !(match[1] || match[2])) return null;
  return BigInt(match[1] || "0") * scale + BigInt((match[2] || "").padEnd(12, "0"));
}

function calculate(values: typeof example) {
  const capital = toTicks(values.capital);
  const risk = toTicks(values.risk);
  const stop = toTicks(values.stop);
  const pip = toTicks(values.pip);
  if (capital === null || capital === BigInt(0) || risk === null || risk > BigInt(100) * scale || stop === null || stop === BigInt(0) || pip === null || pip === BigInt(0)) return null;

  const perLot = stop * pip;
  const numerator = capital * risk;
  const budget = Number(numerator) / Number(BigInt(100) * scale * scale);
  const stepsPerLot = steps[values.step as Step];
  // Integer division floors the volume exactly, including values on a step boundary.
  const lotsInSteps = numerator * stepsPerLot / (BigInt(100) * perLot);
  const riskAfter = Number(lotsInSteps * perLot) / Number(stepsPerLot * scale * scale);
  const capitalNumber = Number(capital) / Number(scale);
  return { budget, lotsInSteps, stepsPerLot, riskAfter, riskPercent: riskAfter / capitalNumber * 100, remaining: Math.max(0, capitalNumber - riskAfter) };
}

const positionFields = [
  ["capital", "Capital disponible"],
  ["risk", "Risque théorique par position (%)"],
  ["stop", "Stop loss (pips)"],
  ["pip", "Valeur du pip par lot"],
] as const;

export function PositionSizeCalculator() {
  const [values, setValues] = useState(example);
  const result = calculate(values);
  const money = new Intl.NumberFormat("fr-FR", { style: "currency", currency: values.currency });
  const formattedLots = result
    ? new Intl.NumberFormat("fr-FR").format(result.lotsInSteps / result.stepsPerLot)
      + "," + (result.lotsInSteps % result.stepsPerLot).toString().padStart(values.step.length - 2, "0")
    : null;

  return (
    <section className={panel} aria-labelledby="position-size-title">
      <h3 id="position-size-title" className="mb-2 text-xl font-bold text-white">Calculateur de taille de position Forex</h3>
      <p className="mb-4 text-sm text-zinc-400">Calcule le volume théorique correspondant à un risque prédéfini. Les valeurs initiales sont un exemple pédagogique.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="min-w-0 text-sm">
          Devise du compte
          <select className={field} value={values.currency} onChange={(e) => setValues({ ...values, currency: e.target.value, pip: "" })}>
            <option>USD</option><option>EUR</option><option>GBP</option>
          </select>
        </label>
        {positionFields.map(([key, label]) => (
          <label key={key} className="min-w-0 text-sm">
            {label}{key === "pip" && ` (${values.currency})`}
            <input className={field} inputMode="decimal" maxLength={32} value={values[key]}
              onChange={(e) => setValues({ ...values, [key]: e.target.value })} />
          </label>
        ))}
        <label className="min-w-0 text-sm">
          Pas de volume autorisé
          <select className={field} value={values.step} onChange={(e) => setValues({ ...values, step: e.target.value })}>
            <option value="0.001">0,001 lot</option><option value="0.01">0,01 lot</option><option value="0.1">0,1 lot</option>
          </select>
        </label>
      </div>
      <p className="mt-3 text-xs text-zinc-400">Renseigne la valeur du pip dans la devise du compte. Un changement de devise ne convertit aucun montant.</p>
      <div aria-live="polite" className="mt-4 border-t border-zinc-800 pt-3">
        {result ? (
          <>
            <dl className="grid gap-2 text-sm sm:grid-cols-2">
              <div><dt>Budget de risque théorique</dt><dd className="font-bold text-white">{money.format(result.budget)}</dd></div>
              <div><dt>Taille de position estimée</dt><dd className="font-bold text-[#C9A227]">{formattedLots} lot</dd></div>
              <div><dt>Risque théorique après arrondi</dt><dd className="font-bold text-white">{money.format(result.riskAfter)}</dd></div>
              <div><dt>Pourcentage du capital</dt><dd className="font-bold text-white">{fraction.format(result.riskPercent)} %</dd></div>
              <div><dt>Capital restant après perte théorique</dt><dd className="font-bold text-white">{money.format(result.remaining)}</dd></div>
            </dl>
            {result.lotsInSteps === BigInt(0) && <p className="mt-2 text-sm text-[#C9A227]">Le volume obtenu est inférieur au pas minimum sélectionné.</p>}
          </>
        ) : <p className="text-sm text-[#C9A227]">Renseigne un capital, un stop et une valeur du pip strictement positifs, et un risque compris entre 0 et 100 %.</p>}
      </div>
      <p className="mt-4 text-sm text-zinc-400">Simulation pédagogique hors frais, glissement de prix et contraintes de marge. La perte réelle peut être supérieure au risque initialement prévu.</p>
      <p className="mt-2 text-xs text-zinc-400">Le calcul ne tient pas compte du spread, des volumes minimal et maximal, ni des conditions d’exécution propres au courtier et à l’instrument.</p>
      <button type="button" className="mt-3 text-sm font-bold text-[#C9A227] underline underline-offset-4" onClick={() => setValues(example)}>Réinitialiser l’exemple</button>
    </section>
  );
}

const euros = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export function DrawdownCalculator() {
  const [loss, setLoss] = useState(50);
  return (
    <section className={panel} aria-labelledby="drawdown-calculator-title">
      <h3 id="drawdown-calculator-title" className="mb-3 text-xl font-bold text-white">Simuler une perte de capital</h3>
      <label htmlFor="drawdown-loss" className="text-sm">Perte du capital : {loss} %</label>
      <input id="drawdown-loss" className="mt-2 block w-full accent-[#C9A227]" type="range"
        min={5} max={90} step={5} value={loss} onChange={(e) => setLoss(Number(e.target.value))} />
      <div className="flex justify-between text-xs text-zinc-400" aria-hidden="true"><span>5 %</span><span>50 %</span><span>90 %</span></div>
      <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2" aria-live="polite">
        <div><dt>Capital restant sur 10 000 €</dt><dd className="font-bold text-white">{euros.format(10000 * (100 - loss) / 100)}</dd></div>
        <div><dt>Gain nécessaire pour récupérer</dt><dd className="font-bold text-[#C9A227]">+{fraction.format(loss / (100 - loss) * 100)} %</dd></div>
      </dl>
      <p className="mt-3 text-sm text-zinc-400">Calcul mathématique sans frais ni apports supplémentaires. Il ne représente pas une prévision de récupération du capital.</p>
    </section>
  );
}
