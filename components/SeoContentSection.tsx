"use client";

import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/components/LanguageProvider";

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
  const { t } = useLanguage();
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
    <Card className="mt-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
          {steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>

        <div className="border-t border-border pt-5">
          <h2 className="mb-3 text-lg font-bold text-foreground">
            {t.faqHeading}
          </h2>
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {relatedLinks.length > 0 && (
          <div className="border-t border-border pt-4">
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {t.relatedHeading}
            </h3>
            <div className="flex flex-wrap gap-2">
              {relatedLinks.map((link) => (
                <Button key={link.href} variant="outline" size="sm" asChild>
                  <Link href={link.href}>{link.label}</Link>
                </Button>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
