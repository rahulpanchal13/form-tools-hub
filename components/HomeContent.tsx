"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { TOOLS } from "@/lib/tools";
import { EXAM_PRESETS } from "@/lib/presets";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { useLanguage } from "@/components/LanguageProvider";
import { Badge } from "@/components/ui/badge";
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
      {/* Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 px-6 py-10 text-white shadow-lg sm:px-10 sm:py-14">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
          <ShieldCheck className="h-4 w-4 text-emerald-300" />
          <span>{t.heroBadge}</span>
        </div>

        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
          {t.heroTitle}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-indigo-100 sm:text-base">
          {t.heroDesc}
        </p>

        {/* Quick Exam Presets */}
        <div className="mt-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-indigo-200">
            {t.quickPresets}
          </p>
          <div className="flex flex-wrap gap-2">
            {EXAM_PRESETS.slice(0, 7).map((preset) => (
              <Link
                key={preset.slug}
                href={`/presets/${preset.slug}`}
                className="rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                {preset.shortName} ({preset.targetKb}KB)
              </Link>
            ))}
            <Button variant="success" size="sm" asChild>
              <Link href="/presets">{t.viewAllPresets}</Link>
            </Button>
          </div>
        </div>
      </section>

      <AdSlot variant="banner" />

      {/* Tools Grid */}
      <section>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
              {t.allToolsTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{t.allToolsSub}</p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool) => {
            const tr = t.tools[tool.id];
            return (
              <Link key={tool.id} href={tool.href} className="group block h-full">
                <Card className="flex h-full flex-col justify-between transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="default">{tool.category}</Badge>
                      <Badge variant="warning">{tool.badge}</Badge>
                    </div>
                    <CardTitle className="mt-2 text-lg group-hover:text-indigo-700">
                      {tr?.title ?? tool.title}
                    </CardTitle>
                    <p className="text-xs font-semibold text-emerald-700">
                      {tr?.hint ?? tool.gujaratiHint}
                    </p>
                    <CardDescription className="pt-1 leading-relaxed">
                      {tr?.desc ?? tool.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center gap-1 text-sm font-bold text-indigo-600">
                      <span>{t.openTool}</span>
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Trust & Features */}
      <Card className="rounded-3xl p-2">
        <CardContent className="grid gap-6 p-5 md:grid-cols-3 sm:p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
            <div>
              <h3 className="font-bold text-slate-900">{t.trust1Title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{t.trust1Desc}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Zap className="mt-0.5 h-6 w-6 shrink-0 text-indigo-600" />
            <div>
              <h3 className="font-bold text-slate-900">{t.trust2Title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{t.trust2Desc}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
            <div>
              <h3 className="font-bold text-slate-900">{t.trust3Title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{t.trust3Desc}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Official Exam Size Reference Table */}
      <Card className="rounded-3xl">
        <CardHeader className="sm:px-8 sm:pt-7">
          <CardTitle className="text-xl font-extrabold">{t.sizeChartTitle}</CardTitle>
          <CardDescription>{t.sizeChartSub}</CardDescription>
        </CardHeader>
        <CardContent className="sm:px-8 sm:pb-7">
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
                  <TableCell className="font-semibold text-slate-900">{p.examName}</TableCell>
                  <TableCell className="text-slate-600">{p.category}</TableCell>
                  <TableCell className="font-mono text-xs text-slate-700">
                    {p.widthPx} × {p.heightPx} px
                  </TableCell>
                  <TableCell>
                    <Badge variant="success">
                      {p.minKb}–{p.maxKb} KB
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Link
                      href={`/presets/${p.slug}`}
                      className="text-xs font-bold text-indigo-600 hover:underline"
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
