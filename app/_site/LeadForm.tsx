"use client";

import { useState, type FormEvent } from "react";
import { getAttribution } from "./tracking";
import PhoneField from "./PhoneField";

// Îlot client : capture e-mail (lead magnet) → /api/submit → Google Sheets.
export default function LeadForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    setStatus("sending");
    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...getAttribution(),
          ...data,
          formType: "lead",
          page: "/",
          lang: "fr",
          source: "home-checklist",
          consent: data.consent === "on" ? "on" : "",
          marketingConsent: data.marketingConsent === "on" ? "yes" : "no",
        }),
      });
      const result = await response.json();
      setStatus(response.ok && result.emailSent === true ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="max-w-2xl mx-auto bg-[#0B0B0D]/40 border border-white/20 p-6 rounded-sm text-center">
        <p className="text-white font-bold">Merci 👍 Vérifie ta boîte mail.</p>
        <p className="text-white/70 text-sm mt-1">La checklist arrive dans quelques instants.</p>
        <p className="text-[#C9A227] text-xs mt-3 leading-relaxed">📥 Pense à vérifier tes spams (et l'onglet Promotions) : si tu nous y trouves, ajoute-nous à tes contacts de confiance pour bien recevoir nos messages.</p>
      </div>
    );
  }

  return (
    <>
      <form className="flex flex-col gap-4 max-w-2xl mx-auto" onSubmit={handleSubmit}>
        <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            name="prenom"
            placeholder="Ton prénom *"
            aria-label="Ton prénom"
            className="px-6 py-4 bg-[#0B0B0D]/50 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white w-full sm:flex-1 rounded-sm"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Ton adresse email *"
            aria-label="Ton adresse email"
            className="px-6 py-4 bg-[#0B0B0D]/50 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white w-full sm:flex-1 rounded-sm"
            required
          />
        </div>
        <div role="group" aria-labelledby="checklist-phone-label">
          <p id="checklist-phone-label" className="mb-2 text-left text-sm text-white">Ton numéro de téléphone *</p>
          <PhoneField lang="fr" variant="light" className="w-full" />
        </div>
        <label className="flex items-start gap-2.5 text-left text-xs text-white/70">
          <input name="consent" type="checkbox" required className="mt-0.5 accent-white" />
          <span>Je souhaite recevoir la checklist gratuite.</span>
        </label>
        <label className="flex items-start gap-2.5 text-left text-xs text-white/70">
          <input name="marketingConsent" type="checkbox" className="mt-0.5 accent-white" />
          <span>J&apos;accepte également d&apos;être recontacté(e) par KILLEURUSD au sujet de ses ressources et de son programme.</span>
        </label>
        {status === "error" && (
          <p role="alert" className="text-sm text-white">L&apos;envoi de la checklist n&apos;a pas pu être confirmé. Réessaie dans quelques instants.</p>
        )}
        <button type="submit" disabled={status === "sending"} className="px-8 py-4 bg-white text-[#7A0F0F] font-bold uppercase tracking-wider hover:bg-zinc-200 transition-colors rounded-sm w-full">
          {status === "sending" ? "Envoi en cours…" : "Télécharger la checklist"}
        </button>
      </form>
      <p className="text-white/50 text-xs mt-4">
        * Champs obligatoires. Consulte notre{" "}
        <a href="/confidentialite" className="underline hover:text-white">Politique de confidentialité</a>{" "}
        pour connaître les modalités de traitement de tes données.
      </p>
      <p className="text-white/70 text-xs mt-1">Accès immédiat. Désinscription en un clic.</p>
    </>
  );
}
