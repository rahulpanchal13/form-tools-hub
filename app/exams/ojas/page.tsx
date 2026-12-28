import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, AlertTriangle, CheckCircle2, FileText, Image as ImageIcon } from "lucide-react";
import { getPresetBySlug, getPresetLimitLabel } from "@/lib/presets";
import { PhotoResizerTool } from "@/components/tools/PhotoResizerTool";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "OJAS / GPSC / GSSSB Photo, Signature & Document Tools (10–15 KB)",
  description:
    "All-in-one OJAS, GPSC, and GSSSB exam hub: resize passport photo (144×200 px) and signature (300×100 px) to 10–15 KB, clean paper signature, merge PDFs, and check form rules in Gujarati & English.",
  alternates: { canonical: "/exams/ojas" },
};

const OJAS_DOCUMENT_TOOLS = [
  {
    href: "/tools/signature-cleaner",
    title: "Signature Whitener & Cleaner",
    titleGu: "સહીનું બેકગ્રાઉન્ડ સફેદ કરો",
    desc: "Remove grey phone-camera shadow from paper signatures and sharpen dark ink before resizing to 10–15 KB.",
    descGu: "ફોનથી પાડેલા સહીના ફોટાનો ગ્રે શેડો દૂર કરી કાગળ ચોખ્ખો સફેદ બનાવો.",
  },
  {
    href: "/tools/photo-bg-changer",
    title: "Photo Background Changer",
    titleGu: "ફોટોનું બેકગ્રાઉન્ડ બદલો",
    desc: "Replace plain wall backgrounds with white or light blue.",
    descGu: "ફોટા પાછળ સફેદ કે આછો વાદળી રંગ સેટ કરો.",
    warning: "Check your exam notice. Edited photos may be rejected.",
    warningGu: "તમારી પરીક્ષાની જાહેરાત જરૂર ચકાસો. એડિટ કરેલા ફોટા નામંજૂર થઈ શકે છે.",
  },
  {
    href: "/tools/pdf-merger",
    title: "PDF Merger & Page Reorder",
    titleGu: "માર્કશીટ અને સર્ટિફિકેટ PDF મર્જર",
    desc: "Combine marksheets, caste certificate, and LC into one PDF and reorder pages offline.",
    descGu: "માર્કશીટ, જાતિનો દાખલો અને LC ને એક જ PDF માં જોડો.",
  },
  {
    href: "/tools/pdf-compressor",
    title: "Exact KB PDF Compressor",
    titleGu: "PDF ની સાઇઝ KB માં ઘટાડો",
    desc: "Shrink scanned document PDFs under 100 KB, 200 KB, or 500 KB directly in your browser.",
    descGu: "સ્કેન કરેલી PDF ફાઇલની સાઇઝ 100 KB, 200 KB કે 500 KB થી ઓછી કરો.",
  },
  {
    href: "/tools/jpg-to-pdf",
    title: "JPG / PNG to PDF Converter",
    titleGu: "ફોટોમાંથી PDF બનાવો",
    desc: "Convert phone-clicked document photos into a single clean A4 PDF.",
    descGu: "મોબાઇલથી પાડેલા ડોક્યુમેન્ટ ફોટાને એક A4 PDF માં ફેરવો.",
  },
  {
    href: "/tools/age-calculator",
    title: "Exam Age Calculator",
    titleGu: "પરીક્ષા માટે ઉંમર ગણો",
    desc: "Calculate exact years, months, and days on a cut-off date. Check your specific OJAS advertisement for official age limits and relaxations.",
    descGu: "આપેલ તારીખ મુજબ ચોક્કસ ઉંમર (વર્ષ, મહિના, દિવસ) ગણો. સત્તાવાર વયમર્યાદા અને છૂટછાટ માટે તમારી OJAS જાહેરાત અવશ્ય વાંચો.",
  },
  {
    href: "/tools/dv-checklist",
    title: "Document Verification Checklist",
    titleGu: "ડોક્યુમેન્ટ વેરિફિકેશન લિસ્ટ",
    desc: "Keep track of original certificates and self-attested copies before document verification.",
    descGu: "ડોક્યુમેન્ટ વેરિફિકેશન પહેલાં જરૂરી અસલ પ્રમાણપત્રોની યાદી તપાસો.",
  },
];

const OJAS_FAQS = [
  {
    qEn: "What is the OJAS passport photo and signature size in KB and pixels?",
    aEn: "OJAS requires a JPG passport photo of 144×200 px (5 cm high × 3.6 cm wide) between 10 KB and 15 KB, and a JPG signature of 300×100 px (2.5 cm high × 7.5 cm wide) between 10 KB and 15 KB.",
    qGu: "OJAS ફોર્મમાં પાસપોર્ટ ફોટો અને સહીની સાઇઝ કેટલી હોવી જોઈએ?",
    aGu: "OJAS માં પાસપોર્ટ ફોટો JPG ફોર્મેટમાં 144×200 પિક્સેલ (ઊંચાઈ 5 cm × પહોળાઈ 3.6 cm) અને 10 KB થી 15 KB ની વચ્ચે હોવો જોઈએ. સહી 300×100 પિક્સેલ (ઊંચાઈ 2.5 cm × પહોળાઈ 7.5 cm) અને 10 KB થી 15 KB ની વચ્ચે હોવી જોઈએ.",
  },
  {
    qEn: "Why does OJAS reject photos or signatures below 10 KB?",
    aEn: "OJAS portals enforce both a 10 KB minimum and a 15 KB maximum. Files smaller than 10 KB are rejected. Our OJAS resizer targets 14 KB and keeps the output at or above 10 KB.",
    qGu: "10 KB થી ઓછી સાઇઝ હોય તો OJAS ફોટો કે સહી કેમ સ્વીકારતું નથી?",
    aGu: "OJAS પોર્ટલ પર ઓછામાં ઓછી 10 KB અને વધુમાં વધુ 15 KB ની મર્યાદા છે. 10 KB થી નાની ફાઇલ પોર્ટલ સ્વીકારતું નથી. અમારું ટૂલ 14 KB લક્ષ્ય રાખીને ફાઇલને 10–15 KB ની વચ્ચે જ રાખે છે.",
  },
  {
    qEn: "Are my personal photos and documents uploaded to any server?",
    aEn: "No. All resizing, signature cleaning, and PDF tools run 100% inside your browser on your phone or computer.",
    qGu: "શું મારો ફોટો, સહી કે ડોક્યુમેન્ટ કોઈ સર્વર પર અપલોડ થાય છે?",
    aGu: "ના. બધું જ કામ તમારા ફોન કે કોમ્પ્યુટરના બ્રાઉઝરમાં જ થાય છે — કોઈ ફાઇલ બહાર મોકલાતી નથી.",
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
      mainEntity: OJAS_FAQS.map((f) => ({
        "@type": "Question",
        name: f.qEn,
        acceptedAnswer: { "@type": "Answer", text: f.aEn },
      })),
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      {/* Breadcrumb + Hero */}
      <div className="space-y-3">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Link href="/" className="hover:text-foreground hover:underline">
            AbhyasTools
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-foreground">OJAS Exam Tools</span>
        </nav>

        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          OJAS / GPSC / GSSSB Photo, Signature &amp; Document Tools
        </h1>

        <p className="text-sm leading-relaxed text-muted-foreground">
          Resize your OJAS passport photo and signature to exact 10–15 KB JPG limits in one place,
          clean paper shadows, and prepare document PDFs privately in your browser.
        </p>
        <p lang="gu" className="text-sm leading-relaxed text-foreground/90">
          ગુજરાત OJAS, GPSC અને GSSSB ભરતી ફોર્મ માટે પાસપોર્ટ ફોટો અને સહી એક જ જગ્યાએ 10–15 KB માં
          રિસાઇઝ કરો, સહીનું બેકગ્રાઉન્ડ ચોખ્ખું સફેદ બનાવો અને ડોક્યુમેન્ટ PDF તૈયાર કરો.
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3">
          <div className="space-y-0.5 text-xs">
            <p className="font-semibold text-foreground">
              Prepare Photo, Signature &amp; Verification PDF together
            </p>
            <p lang="gu" className="text-muted-foreground">
              એક જ પેજ પર OJAS ફોટો, સહી અને ડોક્યુમેન્ટ PDF તૈયાર કરો.
            </p>
          </div>
          <Link
            href="/exams/ojas/kit"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Open OJAS Form Kit
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Rules Summary Cards from lib/presets.ts */}
      <section aria-label="OJAS Photo and Signature Rules" className="grid gap-4 sm:grid-cols-2">
        {[ojasPhoto, ojasSign].map((preset) => (
          <Card key={preset.slug}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                  <ImageIcon className="h-3.5 w-3.5" />
                  {preset.category}
                </span>
                <span className="rounded bg-muted px-2 py-0.5 font-mono text-xs font-semibold text-foreground">
                  {preset.widthPx}×{preset.heightPx} px
                </span>
              </div>
              <CardTitle className="mt-1 text-base">{preset.examName}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs">
              <p className="text-muted-foreground">{preset.notes}</p>
              <p lang="gu" className="text-foreground/90">
                {preset.category === "Photo"
                  ? `ફોટો સાઇઝ: ${preset.widthPx}×${preset.heightPx} px (ઊંચાઈ 5 cm × પહોળાઈ 3.6 cm) • ${preset.minKb}–${preset.maxKb} KB JPG.`
                  : `સહી સાઇઝ: ${preset.widthPx}×${preset.heightPx} px (ઊંચાઈ 2.5 cm × પહોળાઈ 7.5 cm) • ${preset.minKb}–${preset.maxKb} KB JPG.`}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <span className="rounded border border-border bg-muted/50 px-2 py-0.5 font-medium text-foreground">
                  {getPresetLimitLabel(preset)}
                </span>
                <span className="rounded border border-primary/30 bg-primary/10 px-2 py-0.5 font-semibold text-primary">
                  Target: {preset.targetKb} KB
                </span>
              </div>
              <Link
                href={`/presets/${preset.slug}`}
                className="inline-flex items-center gap-1 pt-1 font-semibold text-primary hover:underline"
              >
                Open dedicated {preset.shortName} page
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Interactive OJAS-only Resizer */}
      <section aria-label="OJAS Photo and Signature Resizer" className="space-y-3">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-foreground sm:text-xl">
            Quick OJAS Photo &amp; Signature Resizer
          </h2>
          <p lang="gu" className="text-xs text-muted-foreground sm:text-sm">
            ઉપરથી Photo અથવા Signature પસંદ કરી ફાઇલ અપલોડ કરો — સાઇઝ આપમેળે 10–15 KB ની વચ્ચે સેટ થઈ જશે.
          </p>
        </div>

        <PhotoResizerTool
          initialPresetSlug="ojas-photo-resizer"
          allowedPresetSlugs={["ojas-photo-resizer", "ojas-signature-resizer"]}
          hidePresetBanner
        />
      </section>

      {/* Bilingual Upload Rules & Checklist */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <span>OJAS Form Upload Rules (English &amp; ગુજરાતી)</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-5 text-sm sm:grid-cols-2">
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            <li>
              <strong>Photo ({ojasPhoto.widthPx}×{ojasPhoto.heightPx} px):</strong> Light or plain white
              background, clear front-facing face, JPG format strictly between {ojasPhoto.minKb} KB and{" "}
              {ojasPhoto.maxKb} KB.
            </li>
            <li>
              <strong>Signature ({ojasSign.widthPx}×{ojasSign.heightPx} px):</strong> Sign with black or
              dark blue pen on unruled plain white paper, JPG format strictly between{" "}
              {ojasSign.minKb} KB and {ojasSign.maxKb} KB.
            </li>
            <li>
              <strong>Minimum {ojasPhoto.minKb} KB rule:</strong> Files below {ojasPhoto.minKb} KB are
              rejected by the portal. Do not over-compress.
            </li>
            <li>
              <strong>Check advertisement:</strong> Always read your specific OJAS recruitment
              advertisement for any post-specific instructions or age criteria.
            </li>
          </ul>

          <ul lang="gu" className="list-disc space-y-2 pl-5 text-foreground/90">
            <li>
              <strong>ફોટો ({ojasPhoto.widthPx}×{ojasPhoto.heightPx} px):</strong> સાદા સફેદ કે આછા
              બેકગ્રાઉન્ડમાં સીધો પાસપોર્ટ ફોટો, JPG ફોર્મેટ અને {ojasPhoto.minKb}–{ojasPhoto.maxKb} KB.
            </li>
            <li>
              <strong>સહી ({ojasSign.widthPx}×{ojasSign.heightPx} px):</strong> લીટી વગરના કોરા સફેદ
              કાગળ પર કાળી કે ઘેરી વાદળી પેનથી સહી કરો, JPG ફોર્મેટ અને {ojasSign.minKb}–{ojasSign.maxKb} KB.
            </li>
            <li>
              <strong>ઓછામાં ઓછા {ojasPhoto.minKb} KB જરૂરી:</strong> {ojasPhoto.minKb} KB થી ઓછી
              સાઇઝની ફાઇલ પોર્ટલ પર સ્વીકારાતી નથી.
            </li>
            <li>
              <strong>જાહેરાત ચકાસો:</strong> દરેક ભરતીની ચોક્કસ શરતો અને વયમર્યાદા માટે તમારી OJAS
              જાહેરાત અવશ્ય વાંચો.
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Document & Form Tools for OJAS */}
      <section aria-label="OJAS Document and Form Tools" className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-foreground sm:text-xl">
            OJAS Document &amp; Form Helper Tools
          </h2>
          <p lang="gu" className="text-xs text-muted-foreground sm:text-sm">
            ફોર્મ ભરતા સમયે ઉપયોગી સહી ક્લીનર, PDF ટૂલ્સ અને ઉંમર ગણતરીના ટૂલ્સ:
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {OJAS_DOCUMENT_TOOLS.map((tool) => (
            <Card key={tool.href} className="flex flex-col">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <FileText className="h-4 w-4 shrink-0 text-primary" />
                  <span>{tool.title}</span>
                </CardTitle>
                <p lang="gu" className="text-xs font-medium text-primary">
                  {tool.titleGu}
                </p>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between space-y-3 pt-0 text-xs">
                <div className="space-y-2.5">
                  <p className="text-muted-foreground">{tool.desc}</p>
                  <p lang="gu" className="text-foreground/85">
                    {tool.descGu}
                  </p>
                  {tool.warning && (
                    <div className="flex items-start gap-1.5 rounded-md border border-amber-500/40 bg-amber-500/10 px-2.5 py-2 font-medium text-amber-800 dark:text-amber-300">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <div className="space-y-0.5">
                        <p>{tool.warning}</p>
                        <p lang="gu">{tool.warningGu}</p>
                      </div>
                    </div>
                  )}
                </div>
                <Link
                  href={tool.href}
                  className="inline-flex items-center gap-1 pt-1 font-semibold text-primary hover:underline"
                >
                  Open tool
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Bilingual FAQs */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            OJAS Photo &amp; Signature FAQs (English &amp; ગુજરાતી)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="space-y-2">
            {OJAS_FAQS.map((faq, i) => (
              <AccordionItem key={i} value={`ojas-faq-${i}`}>
                <AccordionTrigger className="text-left">
                  <span>
                    {faq.qEn}{" "}
                    <span lang="gu" className="block text-xs font-normal text-muted-foreground">
                      {faq.qGu}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="space-y-2">
                  <p>{faq.aEn}</p>
                  <p lang="gu" className="text-foreground/90">
                    {faq.aGu}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
