import type { Metadata } from "next";
import Home from "../_site/pages/Home";
import { faqs } from "../_site/faq";

const title = "Formation Trading & Coaching Individuel | KILLEURUSD";
const description = "Apprends le trading avec KILLEURUSD. Price Action, analyse technique, gestion du risque et coaching trading individuel chaque semaine pendant 3 mois.";
const canonical = "https://www.killeurusd.com/";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical, languages: { "fr-FR": canonical, en: "/en", "x-default": canonical } },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: canonical, siteName: "KILLEUR USD", type: "website", locale: "fr_FR", images: ["/logo.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/logo.png"] },
};

// JSON-LD FAQPage : rend les questions/réponses extractibles par Google & les moteurs IA.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Home />
    </>
  );
}
