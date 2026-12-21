import Link from "next/link";

export interface FaqItem {
  question: string;
  answer: string;
}

interface SeoContentSectionProps {
  title: string;
  steps: string[];
  faqs: FaqItem[];
  relatedLinks?: { href: string; label: string }[];
}

export function SeoContentSection({
  title,
  steps,
  faqs,
  relatedLinks = [],
}: SeoContentSectionProps) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="mt-10 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div>
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600">
          {steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </div>

      <div className="border-t border-slate-100 pt-5">
        <h2 className="text-lg font-bold text-slate-900">
          Frequently Asked Questions (FAQ)
        </h2>
        <div className="mt-3 space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-xl bg-slate-50 p-4">
              <h3 className="text-sm font-bold text-slate-900">{faq.question}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>

      {relatedLinks.length > 0 && (
        <div className="border-t border-slate-100 pt-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Related Form Tools
          </h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:border-indigo-300 hover:bg-indigo-50"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
