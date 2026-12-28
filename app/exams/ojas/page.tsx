import type { Metadata } from "next";
import { getPresetBySlug } from "@/lib/presets";
import { OjasHubContent } from "@/components/tools/OjasHubContent";

export const metadata: Metadata = {
  title: "OJAS / GPSC / GSSSB Photo, Signature & Document Tools (10–15 KB)",
  description:
    "All-in-one OJAS, GPSC, and GSSSB exam hub: resize passport photo (144×200 px) and signature (300×100 px) to 10–15 KB, clean paper signature, merge PDFs, and check form rules in Gujarati & English.",
  alternates: { canonical: "/exams/ojas" },
};

const OJAS_FAQ_SCHEMA_ITEMS = [
  {
    q: "What is the OJAS passport photo and signature size in KB and pixels?",
    a: "OJAS requires a JPG passport photo of 144×200 px (5 cm high × 3.6 cm wide) between 10 KB and 15 KB, and a JPG signature of 300×100 px (2.5 cm high × 7.5 cm wide) between 10 KB and 15 KB.",
  },
  {
    q: "Why does OJAS reject photos or signatures below 10 KB?",
    a: "OJAS portals enforce both a 10 KB minimum and a 15 KB maximum. Files smaller than 10 KB are rejected. Our OJAS resizer targets 14 KB and keeps the output at or above 10 KB.",
  },
  {
    q: "Are my personal photos and documents uploaded to any server?",
    a: "No. All resizing, signature cleaning, and PDF tools run 100% inside your browser on your phone or computer.",
  },
];

export default function OjasExamHubPage() {
  const ojasPhoto = getPresetBySlug("ojas-photo-resizer")!;
  const ojasSign = getPresetBySlug("ojas-signature-resizer")!;
  const pageUrl = "https://abhyastools.in/exams/ojas";

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "AbhyasTools", item: "https://abhyastools.in/" },
        { "@type": "ListItem", position: 2, name: "OJAS Exam Tools", item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: OJAS_FAQ_SCHEMA_ITEMS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <OjasHubContent ojasPhoto={ojasPhoto} ojasSign={ojasSign} />
    </div>
  );
}
