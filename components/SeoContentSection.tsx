"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Share2 } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/components/LanguageProvider";
import { TOOL_GUIDES } from "@/lib/toolGuides";
import { TOOLS } from "@/lib/tools";

export interface FaqItem {
  question: string;
  answer: string;
}

interface SeoContentSectionProps {
  toolId?: string;
  breadcrumbTitle?: string;
  title: string;
  steps: string[];
  faqs: FaqItem[];
  relatedLinks?: { href: string; label: string }[];
}

export function SeoContentSection({
  toolId,
  breadcrumbTitle,
  title,
  steps,
  faqs,
  relatedLinks = [],
}: SeoContentSectionProps) {
  const { lang, t } = useLanguage();
  const pathname = usePathname() || "/";
  const pageUrl = `https://abhyastools.in${pathname}`;

  const localized = toolId ? TOOL_GUIDES[toolId]?.[lang] : undefined;
  const activeTitle = localized?.title ?? title;
  const activeSteps = localized?.steps ?? steps;
  const activeFaqs = localized?.faqs ?? faqs;
  const resolvedBreadcrumbTitle =
    breadcrumbTitle ??
    (toolId ? TOOLS.find((tool) => tool.id === toolId)?.title : undefined) ??
    title;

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

  const showBreadcrumb = pathname !== "/";

  const breadcrumbSchema = showBreadcrumb
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "AbhyasTools",
            item: "https://abhyastools.in/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: resolvedBreadcrumbTitle,
            item: pageUrl,
          },
        ],
      }
    : null;

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: title,
    url: pageUrl,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
  };

  const schemas = breadcrumbSchema
    ? [faqSchema, breadcrumbSchema, appSchema]
    : [faqSchema, appSchema];

  return (
    <Card className="mt-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <CardHeader>
        {showBreadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="mb-1 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
          >
            <Link href="/" className="hover:text-foreground hover:underline">
              AbhyasTools
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-foreground">{resolvedBreadcrumbTitle}</span>
          </nav>
        )}
        <CardTitle className="text-lg">{activeTitle}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
          {activeSteps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>

        <div className="border-t border-border pt-5">
          <h2 className="mb-3 text-lg font-bold text-foreground">
            {t.faqHeading}
          </h2>
          <Accordion type="single" collapsible className="space-y-2">
            {activeFaqs.map((faq, i) => (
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
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {relatedLinks.map((link) => (
                  <Button key={link.href} variant="outline" size="sm" asChild>
                    <Link href={link.href}>{link.label}</Link>
                  </Button>
                ))}
              </div>
              <Button
                type="button"
                variant="success"
                size="sm"
                onClick={() => {
                  const url = typeof window !== "undefined" ? window.location.href : "";
                  const msg = encodeURIComponent(
                    `Check out this free student & exam tool on AbhyasTools: ${url}`
                  );
                  window.open(`https://wa.me/?text=${msg}`, "_blank", "noopener,noreferrer");
                }}
              >
                <Share2 className="h-3.5 w-3.5" />
                {t.shareWhatsApp}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
