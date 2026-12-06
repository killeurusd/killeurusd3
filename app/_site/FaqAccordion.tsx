"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { faqs } from "./faq";

// Îlot client : seul l'accordéon FAQ a besoin d'interactivité.
export default function FaqAccordion({ items = faqs, idPrefix = "faq" }: { items?: { q: string; a: string }[]; idPrefix?: string }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  return (
    <div className="space-y-4">
      {items.map((faq, idx) => (
        <div key={idx} className="border border-zinc-800 bg-[#111114]">
          <h3>
            <button
              type="button"
              id={`${idPrefix}-question-${idx}`}
              aria-controls={`${idPrefix}-answer-${idx}`}
              className="w-full text-left px-8 py-6 flex justify-between items-center text-white font-bold hover:text-[#C9A227] transition-colors"
              onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              aria-expanded={openFaq === idx}
            >
              <span className="pr-6 text-lg">{faq.q}</span>
              <ChevronRight className={`w-5 h-5 shrink-0 transition-transform ${openFaq === idx ? "rotate-90 text-[#C9A227]" : "text-zinc-600"}`} />
            </button>
          </h3>
          <div id={`${idPrefix}-answer-${idx}`} aria-labelledby={`${idPrefix}-question-${idx}`} hidden={openFaq !== idx} className="px-8 pb-8 text-zinc-400 mt-2 leading-relaxed text-base border-t border-zinc-800/50 pt-6">
            {faq.a.split("\n\n").map((paragraph) => <p key={paragraph} className="mb-3 last:mb-0">{paragraph}</p>)}
          </div>
        </div>
      ))}
    </div>
  );
}
