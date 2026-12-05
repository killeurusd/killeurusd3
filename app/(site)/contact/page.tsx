import type { Metadata } from "next";
import Contact from "../../_site/pages/Contact";

export const metadata: Metadata = {
  title: "Contact & Coaching Trading Individuel | KILLEURUSD",
  description:
    "Une question sur notre formation trading, notre méthode Price Action ou notre coaching individuel ? Échange avec l'équipe KILLEURUSD.",
  alternates: { canonical: "/contact" },
  robots: { index: true, follow: true },
};

const contactPage = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contacter l’équipe KILLEURUSD",
  url: "https://www.killeurusd.com/contact",
  inLanguage: "fr",
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPage).replace(/</g, "\\u003c") }}
      />
      <Contact />
    </>
  );
}
