"use client";

import { useId, useState } from "react";

const pairs = {
  "EUR/USD": { quote: "USD", pipDecimals: 4 },
  "GBP/USD": { quote: "USD", pipDecimals: 4 },
  "USD/JPY": { quote: "JPY", pipDecimals: 2 },
  "EUR/JPY": { quote: "JPY", pipDecimals: 2 },
  "EUR/GBP": { quote: "GBP", pipDecimals: 4 },
  "USD/CAD": { quote: "CAD", pipDecimals: 4 },
} as const;

type Pair = keyof typeof pairs;
const examplePips = { pair: "EUR/USD" as Pair, initial: "1,0850", final: "1,0860" };
const exampleSpread = { pair: "EUR/USD" as Pair, bid: "1,08500", ask: "1,08512", lots: "0,10", units: "100000" };
const scale = BigInt(100_000_000);
const scaleNumber = Number(scale);
const zero = BigInt(0);
const field = "mt-1 w-full min-w-0 rounded-sm border border-zinc-700 bg-[#0B0B0D] px-3 py-2 text-white focus:border-[#C9A227] focus-visible:outline focus-visible:outline-[#C9A227]";
const panel = "my-8 rounded-sm border border-zinc-800 bg-[#111114] p-4 text-base sm:p-6";
const resetStyle = "mt-3 text-sm font-bold text-[#C9A227] underline underline-offset-4 focus-visible:outline focus-visible:outline-[#C9A227]";
const decimal = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 8 });
const signed = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 8, signDisplay: "exceptZero" });

function positiveTicks(text: string) {
  const match = text.trim().match(/^(\d{0,12})(?:[.,](\d{0,8}))?$/);
  if (!match || !(match[1] || match[2])) return null;
  const ticks = BigInt(match[1] || "0") * scale + BigInt((match[2] || "").padEnd(8, "0"));
  return ticks > zero ? ticks : null;
}

function PairField({ value, onChange }: { value: Pair; onChange: (pair: Pair) => void }) {
  const id = useId();
  return (
    <div className="min-w-0 text-sm">
      <label htmlFor={id}>Paire de devises</label>
      <select id={id} className={field} value={value} onChange={(e) => onChange(e.target.value as Pair)}>
        {Object.keys(pairs).map((pair) => <option key={pair}>{pair}</option>)}
      </select>
    </div>
  );
}

function DecimalField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="min-w-0 text-sm">
      {label}
      <input className={field} inputMode="decimal" maxLength={22} value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function Results({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid gap-3 text-sm sm:grid-cols-2">
      {items.map(([label, value]) => (
        <div key={label} className="min-w-0">
          <dt>{label}</dt>
          <dd className="break-words font-bold text-[#C9A227]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const pipLabel = (value: number) => Math.abs(value) >= 2 ? "pips" : "pip";

export function ForexPipCalculator() {
  const [values, setValues] = useState(examplePips);
  const initial = positiveTicks(values.initial);
  const final = positiveTicks(values.final);
  const change = initial === null || final === null ? null : Number(final - initial) / scaleNumber;
  const pips = initial === null || final === null ? null
    : Number(final - initial) / (scaleNumber / 10 ** pairs[values.pair].pipDecimals);

  return (
    <section className={panel} aria-labelledby="forex-pips-title">
      <h3 id="forex-pips-title" className="mb-2 text-xl font-bold text-white">Calculateur de pips Forex</h3>
      <p className="mb-4 text-sm text-zinc-400">Mesure la variation entre deux cotations fictives ou historiques.</p>
      <div className="grid gap-3 sm:grid-cols-3">
        <PairField value={values.pair} onChange={(pair) => setValues({ ...values, pair })} />
        <DecimalField label="Prix initial" value={values.initial} onChange={(initial) => setValues({ ...values, initial })} />
        <DecimalField label="Prix final" value={values.final} onChange={(final) => setValues({ ...values, final })} />
      </div>
      <div aria-live="polite" className="mt-4 border-t border-zinc-800 pt-3">
        {pips !== null && change !== null ? (
          <Results items={[
            ["Variation du prix", signed.format(change)],
            ["Variation en pips", signed.format(pips) + " " + pipLabel(pips)],
            ["Amplitude absolue", decimal.format(Math.abs(pips)) + " " + pipLabel(pips)],
            ["Direction du mouvement", pips > 0 ? "Hausse" : pips < 0 ? "Baisse" : "Stable"],
          ]} />
        ) : <p className="text-sm text-[#C9A227]">Renseigne deux prix strictement positifs, avec huit décimales au maximum.</p>}
      </div>
      <p className="mt-3 text-sm text-zinc-400">Ce calcul mesure une variation de prix. Il ne représente pas un gain ou une perte financière et n&apos;utilise aucune cotation en temps réel.</p>
      <button type="button" className={resetStyle} onClick={() => setValues(examplePips)}>Réinitialiser</button>
    </section>
  );
}

const spreadFields = [
  ["bid", "Prix Bid"],
  ["ask", "Prix Ask"],
  ["lots", "Volume en lots"],
  ["units", "Unités par lot"],
] as const;

function calculateSpread(values: typeof exampleSpread) {
  const bid = positiveTicks(values.bid);
  const ask = positiveTicks(values.ask);
  const lots = positiveTicks(values.lots);
  const units = positiveTicks(values.units);
  if (bid === null || ask === null || lots === null || units === null || units % scale !== zero) {
    return { error: "Renseigne des prix et un volume strictement positifs, ainsi qu’un nombre entier d’unités par lot." };
  }
  if (ask < bid) return { error: "Le prix Ask ne peut pas être inférieur au prix Bid." };

  const pipDecimals = pairs[values.pair].pipDecimals;
  const priceTicks = ask - bid;
  const unitTicks = lots * units;
  const price = Number(priceTicks) / scaleNumber;
  const pips = Number(priceTicks) / (scaleNumber / 10 ** pipDecimals);
  const volume = Number(unitTicks) / scaleNumber ** 2;
  const value = volume / 10 ** pipDecimals;
  const cost = Number(priceTicks * unitTicks) / scaleNumber ** 3;
  return { price, pips, volume, value, cost };
}

export function ForexSpreadCalculator() {
  const [values, setValues] = useState(exampleSpread);
  const result = calculateSpread(values);
  const quote = pairs[values.pair].quote;
  const money = new Intl.NumberFormat("fr-FR", {
    style: "currency", currency: quote, currencyDisplay: "code", maximumFractionDigits: 8,
  });

  return (
    <section className={panel} aria-labelledby="forex-spread-title">
      <h3 id="forex-spread-title" className="mb-2 text-xl font-bold text-white">Calculateur de spread Forex</h3>
      <p className="mb-4 text-sm text-zinc-400">Calcule le spread et son coût théorique dans la devise de cotation.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <PairField value={values.pair} onChange={(pair) => setValues({ ...values, pair })} />
        {spreadFields.map(([key, label]) => (
          <DecimalField key={key} label={label} value={values[key]} onChange={(value) => setValues({ ...values, [key]: value })} />
        ))}
      </div>
      <p className="mt-3 text-xs text-zinc-400">100 000 unités est une convention courante. Vérifie les spécifications du contrat utilisé.</p>
      <div aria-live="polite" className="mt-4 border-t border-zinc-800 pt-3">
        {"error" in result ? <p className="text-sm text-[#C9A227]">{result.error}</p> : (
          <Results items={[
            ["Écart de cotation", decimal.format(result.price)],
            ["Spread", decimal.format(result.pips) + " " + pipLabel(result.pips)],
            ["Volume", decimal.format(result.volume) + " unités"],
            ["Valeur du pip", money.format(result.value)],
            ["Coût théorique du spread", money.format(result.cost)],
          ]} />
        )}
      </div>
      <p className="mt-3 text-sm text-zinc-400">Simulation hors commissions, financement, conversion monétaire et glissement de prix. Le calcul utilise les valeurs saisies localement.</p>
      <button type="button" className={resetStyle} onClick={() => setValues(exampleSpread)}>Réinitialiser</button>
    </section>
  );
}
