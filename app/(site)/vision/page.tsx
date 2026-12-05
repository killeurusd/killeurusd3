import type { Metadata } from "next";
import Vision from "../../_site/pages/Vision";

export const metadata: Metadata = {
  title: "Rayane – Fondateur et Méthode KILLEURUSD",
  description:
    "Découvre le parcours de Rayane, fondateur de KILLEURUSD, et sa méthode de trading fondée sur le Price Action, la gestion du risque et la discipline.",
  alternates: { canonical: "/vision" },
  robots: { index: true, follow: true },
};

const founder = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rayane",
  jobTitle: "Fondateur & Head Trader",
  url: "https://www.killeurusd.com/vision",
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(founder).replace(/</g, "\\u003c") }}
      />
      <Vision />
    </>
  );
}
