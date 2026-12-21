"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Lock, Zap } from "lucide-react";
import { TOOLS } from "@/lib/tools";
import { EXAM_PRESETS } from "@/lib/presets";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { useLanguage } from "@/components/LanguageProvider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function HomeContent() {
  const { t } = useLanguage();

  return (
    <>
      {/* Clean shadcn Header Card */}
      <Card className="px-6 py-8 sm:px-8 sm:py-10">
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          <Lock className="h-3.5 w-3.5" />
          <span>{t.heroBadge}</span>
        </div>

        <h1 className="mt-3 max-w-3xl text-2xl font-bold leading-snug text-foreground sm:text-3xl">
          {t.heroTitle}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          {t.heroDesc}
        </p>

        {/* Quick Exam Presets */}
        <div className="mt-6 border-t border-border pt-5">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t.quickPresets}
          </p>
          <div className="flex flex-wrap gap-2">
            {EXAM_PRESETS.slice(0, 7).map((preset) => (
              <Button key={preset.slug} variant="outline" size="sm" asChild>
                <Link href={`/presets/${preset.slug}`}>
                  {preset.shortName} ({preset.targetKb}KB)
                </Link>
              </Button>
            ))}
            <Button size="sm" asChild>
              <Link href="/presets">{t.viewAllPresets}</Link>
            </Button>
          </div>
        </div>
      </Card>

      <AdSlot variant="banner" />

      {/* Tools Grid */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-foreground sm:text-xl">
            {t.allToolsTitle}
          </h2>
          <p className="mt-0.5 text-[13px] text-muted-foreground sm:text-sm">
            {t.allToolsSub}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool) => {
            const tr = t.tools[tool.id];
            return (
              <Link key={tool.id} href={tool.href} className="group block h-full">
                <Card className="flex h-full flex-col justify-between transition hover:border-foreground/40 hover:shadow-md">
                  <CardHeader className="pb-3">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {tool.category}
                    </span>
                    <CardTitle className="mt-1 text-[15px] font-semibold group-hover:underline">
                      {tr?.title ?? tool.title}
                    </CardTitle>
                    <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      {tr?.hint ?? tool.gujaratiHint}
                    </p>
                    <CardDescription className="pt-1 text-[13px] leading-relaxed">
                      {tr?.desc ?? tool.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center gap-1 text-xs font-semibold text-foreground">
                      <span>{t.openTool}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Practical Highlights */}
      <Card>
        <CardContent className="grid gap-4 p-5 md:grid-cols-3 sm:p-6">
          <div className="flex items-start gap-3">
            <Lock className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <h3 className="text-sm font-semibold text-foreground">{t.trust1Title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {t.trust1Desc}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Zap className="mt-0.5 h-5 w-5 shrink-0 text-foreground" />
            <div>
              <h3 className="text-sm font-semibold text-foreground">{t.trust2Title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {t.trust2Desc}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-foreground" />
            <div>
              <h3 className="text-sm font-semibold text-foreground">{t.trust3Title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {t.trust3Desc}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Official Exam Size Reference Table */}
      <Card>
        <CardHeader className="sm:px-6 sm:pt-6">
          <CardTitle className="text-lg font-bold">{t.sizeChartTitle}</CardTitle>
          <CardDescription>{t.sizeChartSub}</CardDescription>
        </CardHeader>
        <CardContent className="sm:px-6 sm:pb-6">
          <Table className="min-w-[540px]">
            <TableHeader>
              <TableRow>
                <TableHead>Exam / Portal</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Dimensions</TableHead>
                <TableHead>File Size</TableHead>
                <TableHead>Quick Tool</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {EXAM_PRESETS.map((p) => (
                <TableRow key={p.slug}>
                  <TableCell className="font-medium text-foreground">{p.examName}</TableCell>
                  <TableCell className="text-muted-foreground">{p.category}</TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {p.widthPx} × {p.heightPx} px
                  </TableCell>
                  <TableCell className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {p.minKb}–{p.maxKb} KB
                  </TableCell>
                  <TableCell>
                    <Link
                      href={`/presets/${p.slug}`}
                      className="text-xs font-semibold text-foreground underline-offset-4 hover:underline"
                    >
                      {t.resizeNow}
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <SeoContentSection
        title="How to Prepare Documents for Sarkari & Competitive Exam Forms"
        steps={[
          "Choose the required tool above (Photo & Signature Resizer, Exact KB Compressor, Date on Photo, or PDF Merger).",
          "Select your exam preset (e.g. OJAS 15KB, SSC 20-50KB, UPSC, NEET, or PAN) or enter custom dimensions.",
          "Upload your photo, signature, or PDF directly from your phone or PC — nothing is uploaded to any server.",
          "Click Process / Compress and download the ready-to-upload JPG or PDF file instantly.",
        ]}
        faqs={[
          {
            question: "How do I resize a photo under 15 KB for Gujarat OJAS & GPSC?",
            answer:
              "Open our OJAS / GPSC Photo Resizer, upload your passport photo, and click Resize & Compress Now. It automatically sets 120×150 px and compresses the JPG under 15 KB.",
          },
          {
            question: "Are my Aadhar card, marksheets, and photos safe on FormSeva Hub?",
            answer:
              "Yes, 100% safe. All image resizing, KB compression, and PDF merging happens locally inside your own browser using HTML5 Canvas and pdf-lib. Your files never leave your device.",
          },
          {
            question: "How do I add Name and Date of Photo (DOP) for SSC forms?",
            answer:
              "Use our Name & Date on Photo (DOP) Maker, upload your photo, type your name and photo date, and download the JPG with a clean white bottom strip.",
          },
          {
            question: "Can I merge multiple marksheet PDFs into one PDF for free?",
            answer:
              "Yes, open the PDF Merger tool, select 2 or more PDF files, arrange their order using the up/down arrows, and click Merge PDFs Now.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/photo-resizer", label: "Photo & Sign Resizer" },
          { href: "/presets/ojas-photo-resizer", label: "OJAS 15KB Photo" },
          { href: "/presets/ssc-photo-resizer", label: "SSC 20-50KB Photo" },
          { href: "/tools/date-on-photo", label: "Date on Photo (DOP)" },
          { href: "/tools/pdf-merger", label: "PDF Merger" },
          { href: "/tools/age-calculator", label: "Exam Age Calculator" },
        ]}
      />
    </>
  );
}
