"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Mail, MessageSquare, CheckCircle2 } from "lucide-react";
import { Button } from "../ui";
import { LinkButton, SectionHeading } from "../primitives";
import { getAttribution } from "../tracking";
import PhoneField from "../PhoneField";

const fld = "w-full bg-[#111114] border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-[#C9A227] transition-colors rounded-sm";
const lbl = "block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2";

const resources = [
  {
    title: "Découvrir le programme KILLEURUSD",
    description: "Retrouve le détail de notre formation en trading, de nos outils pédagogiques et du coaching individuel hebdomadaire pendant trois mois.",
    label: "Découvrir le programme",
    href: "/#programme",
  },
  {
    title: "Comprendre notre approche",
    description: "Découvre le parcours de Rayane, fondateur de KILLEURUSD, et la philosophie à l'origine de notre méthode.",
    label: "Découvrir notre philosophie",
    href: "/vision",
  },
  {
    title: "Approfondir tes connaissances",
    description: "Explore nos articles consacrés au Price Action, à l'analyse technique, à la gestion du risque et à la discipline d'exécution.",
    label: "Explorer nos ressources pédagogiques",
    href: "/blog",
  },
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setStatus("sending");
    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType: "contact", page: "/contact", lang: "fr", ...getAttribution(), ...data }),
      });
      const result = await response.json();
      setStatus(response.ok && result.ok === true && result.stored === true ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="pt-32 pb-24 max-w-3xl mx-auto px-6 min-h-screen text-center">
      <SectionHeading as="h1" subtitle="Assistance & Accompagnement" title="Contacter l’équipe KILLEURUSD" />
      <div className="text-zinc-400 mb-12 space-y-4 text-lg">
        <p>Tu souhaites apprendre le trading, structurer ta méthode ou comprendre pourquoi ton exécution reste irrégulière ?</p>
        <p>Une question sur notre formation, notre approche du Price Action ou le fonctionnement du coaching trading individuel ?</p>
        <p>Que tu sois débutant en trading ou déjà expérimenté, notre équipe est là pour t&apos;aider à déterminer si le programme KILLEURUSD correspond à tes besoins.</p>
      </div>

      <section className="bg-[#111114] border border-zinc-800 p-6 sm:p-8 rounded-sm mb-12 shadow-lg">
        <h2 className="text-xl text-white font-bold mb-6">Échange directement avec notre équipe</h2>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-center gap-6 md:gap-10">
          <div className="flex items-center text-white group min-w-0">
            <div className="shrink-0 w-12 h-12 bg-[#0B0B0D] border border-zinc-800 rounded-full flex items-center justify-center mr-4 group-hover:border-[#7A0F0F] transition-colors">
              <Mail aria-hidden className="w-5 h-5 text-[#7A0F0F]" />
            </div>
            <div className="text-left min-w-0">
              <h3 className="text-xs text-zinc-400 uppercase font-bold tracking-wider mb-1">Par email</h3>
              <a className="font-bold break-words hover:text-[#C9A227]" href="mailto:contact@killeurusd.com">contact@killeurusd.com</a>
            </div>
          </div>
          <div className="flex items-center text-white group min-w-0">
            <div className="shrink-0 w-12 h-12 bg-[#0B0B0D] border border-zinc-800 rounded-full flex items-center justify-center mr-4 group-hover:border-[#7A0F0F] transition-colors">
              <MessageSquare aria-hidden className="w-5 h-5 text-[#7A0F0F]" />
            </div>
            <div className="text-left min-w-0">
              <h3 className="text-xs text-zinc-400 uppercase font-bold tracking-wider mb-1">Sur Telegram</h3>
              <a className="font-bold break-words hover:text-[#C9A227]" href="https://t.me/KILLEURUSD_Support">@KILLEURUSD_Support</a>
            </div>
          </div>
        </div>
      </section>

      <section id="formulaire" aria-labelledby="contact-form-heading" className="scroll-mt-24">
        <h2 id="contact-form-heading" className="text-2xl text-white font-bold mb-4">Demander un appel de coaching</h2>
        <div className="text-zinc-400 text-sm space-y-2 mb-6">
          <p>Parle-nous de ton parcours et de ce que tu aimerais travailler en coaching.</p>
          <p>Nous te recontacterons pour convenir d’un créneau.</p>
        </div>
        <p role="status" className="sr-only">
          {status === "sending" ? "Envoi en cours." : status === "sent" ? "Demande reçue." : ""}
        </p>

        {status === "sent" ? (
          <div className="bg-[#0B0B0D] border border-[#C9A227]/40 p-10 rounded-sm text-center">
            <CheckCircle2 aria-hidden className="w-12 h-12 text-[#C9A227] mx-auto mb-4" />
            <p className="text-2xl font-bold text-white mb-2">Demande reçue.</p>
            <p className="text-zinc-400">Merci. On revient vers toi avec une réponse adaptée à ton profil.</p>
            <p className="text-[#C9A227] text-xs mt-4 leading-relaxed max-w-md mx-auto">📥 Notre réponse peut arriver dans tes spams ou l&apos;onglet Promotions. Pense à vérifier ces dossiers et à nous ajouter à tes contacts de confiance.</p>
          </div>
        ) : (
          <form
            className="space-y-6 text-left bg-[#0B0B0D] border border-zinc-800 p-6 sm:p-8 md:p-10 rounded-sm"
            method="post"
            onSubmit={handleSubmit}
          >
            <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            <div className="grid md:grid-cols-2 gap-6">
              <div><label htmlFor="contact-name" className={lbl}>Nom complet *</label><input id="contact-name" name="nom" type="text" autoComplete="name" required className={fld} /></div>
              <div><label htmlFor="contact-email" className={lbl}>Adresse email *</label><input id="contact-email" name="email" type="email" autoComplete="email" required className={fld} /></div>
            </div>

            <div>
              <label htmlFor="contact-phone" className={lbl}>Téléphone *</label>
              <PhoneField lang="fr" variant="dark" numberId="contact-phone" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="contact-level" className={lbl}>Ton niveau actuel</label>
                <select id="contact-level" name="niveau" className={fld}>
                  <option>Débutant</option><option>Intermédiaire</option><option>Avancé</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-experience" className={lbl}>Depuis combien de temps tu trades ?</label>
                <select id="contact-experience" name="experience" className={fld}>
                  <option value="Je n'ai jamais tradé">Je n&apos;ai jamais tradé.</option>
                  <option value="Moins d'1 an">Moins d&apos;un an.</option>
                  <option value="1 à 3 ans">Entre 1 et 3 ans.</option>
                  <option value="Plus de 3 ans">Plus de 3 ans.</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="contact-goal" className={lbl}>Ton objectif principal</label>
                <select id="contact-goal" name="objectif" className={fld}>
                  <option value="Devenir rentable régulièrement">Devenir plus régulier dans mon trading.</option>
                  <option value="Structurer ma méthode">Structurer ma méthode et mon plan de trading.</option>
                  <option value="Gérer mes émotions / discipline">Mieux gérer mes émotions et ma discipline.</option>
                  <option value="Vivre du trading">Envisager de vivre du trading à terme.</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-capital" className={lbl}>Capital de départ (indicatif)</label>
                <select id="contact-capital" name="capital" className={fld}>
                  <option value="Moins de 1 000$">Moins de 1 000 $</option>
                  <option value="1 000 – 5 000$">1 000 – 5 000 $</option>
                  <option value="5 000 – 20 000$">5 000 – 20 000 $</option>
                  <option value="Plus de 20 000$">Plus de 20 000 $</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="contact-blocker" className={lbl}>Ton principal blocage aujourd&apos;hui</label>
                <select id="contact-blocker" name="blocage" className={fld}>
                  <option value="Pas de méthode claire">Pas de méthode claire.</option>
                  <option value="Pertes répétées">Pertes répétées.</option>
                  <option value="Émotions / impulsivité">Émotions et impulsivité.</option>
                  <option value="Manque de temps">Manque de temps.</option>
                  <option value="Autre">Autre.</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-start" className={lbl}>Quand veux-tu démarrer ?</label>
                <select id="contact-start" name="demarrage" className={fld}>
                  <option value="Je veux démarrer maintenant">Je veux démarrer maintenant.</option>
                  <option value="Dans le mois">Dans le mois.</option>
                  <option value="Je me renseigne">Je me renseigne.</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className={lbl}>Message (optionnel)</label>
              <textarea id="contact-message" name="message" rows={4} className={fld} placeholder="Décris-nous ta situation, tes difficultés actuelles ou les questions que tu souhaites nous poser." />
            </div>

            <fieldset>
              <legend className={lbl}>Consentement</legend>
              <label className="flex items-start gap-3 text-xs text-zinc-400">
                <input name="consent" type="checkbox" required className="mt-1" />
                <span>J&apos;accepte d&apos;être recontacté(e) par KILLEURUSD au sujet de ma demande.</span>
              </label>
            </fieldset>

            <div className="space-y-1 text-xs text-zinc-400">
              <p>* Champs obligatoires.</p>
              <p>Tes données sont traitées conformément à notre <Link href="/confidentialite" className="underline hover:text-zinc-300">Politique de confidentialité</Link>.</p>
            </div>
            {status === "error" && (
              <p role="alert" className="text-sm text-white">L&apos;envoi de ta demande n&apos;a pas pu être confirmé. Réessaie dans quelques instants ou contacte-nous directement par email.</p>
            )}
            <Button type="submit" className="w-full disabled:opacity-70" disabled={status === "sending"}>
              {status === "sending" ? "Envoi en cours…" : "Envoyer ma demande"}
            </Button>
          </form>
        )}
      </section>

      <section className="mt-16 border-t border-zinc-800 pt-8 space-y-4 text-zinc-400">
        <h2 className="text-2xl text-white font-bold">Un premier échange pour mieux t&apos;orienter.</h2>
        <p>Tu n&apos;as pas besoin d&apos;avoir toutes les réponses avant de nous contacter.</p>
        <p>Que ton principal blocage concerne l&apos;analyse technique, la gestion du risque, la psychologie du trading ou la construction d&apos;un plan de trading, notre objectif est de comprendre ta situation et de répondre à tes interrogations.</p>
        <p>Cet échange ne t&apos;engage à aucune inscription.</p>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl text-white font-bold mb-6">Tu souhaites en savoir plus avant de nous contacter ?</h2>
        <div className="grid gap-4 md:grid-cols-3 text-left">
          {resources.map(({ title, description, label, href }) => (
            <article key={href} className="flex min-w-0 flex-col bg-[#111114] border border-zinc-800 rounded-sm p-5">
              <h3 className="font-bold text-white mb-3">{title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400 mb-4">{description}</p>
              <LinkButton href={href} variant="outline" className="mt-auto text-center px-3">{label}</LinkButton>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
