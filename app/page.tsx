import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { TOOLS } from "@/lib/tools";
import { EXAM_PRESETS } from "@/lib/presets";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FormSeva Hub",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    description:
      "Free, 100% client-side tools for OJAS, GPSC, SSC, UPSC, NEET, IBPS, PAN and Passport exam forms: photo & signature resizer, KB compressor, Date on Photo, PDF merger, and age calculator.",
  };

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 px-6 py-10 text-white shadow-lg sm:px-10 sm:py-14">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
          <ShieldCheck className="h-4 w-4 text-emerald-300" />
          <span>100% Free • Zero Login • Files Never Leave Your Phone</span>
        </div>

        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
          Sarkari & Exam Form Tools in One Click
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-indigo-100 sm:text-base">
          OJAS, GPSC, SSC, UPSC, NEET, IBPS, PAN ane Passport forms mate Photo/Signature
          size (15KB–50KB), Date on Photo (DOP), PDF Merge, ane Exam Age Calculator —
          badhu ek j jagya e.
        </p>

        {/* Quick Exam Presets */}
        <div className="mt-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-indigo-200">
            Quick Exam Presets:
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
            <Link
              href="/presets"
              className="rounded-xl bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-400"
            >
              View All Presets →
            </Link>
          </div>
        </div>
      </section>

      <AdSlot variant="banner" />

      {/* Tools Grid */}
      <section>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
              All Essential Form Tools
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Fast, mobile-friendly tools designed for Indian competitive exams & portals.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool) => (
            <Link
              key={tool.id}
              href={tool.href}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700">
                    {tool.category}
                  </span>
                  <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                    {tool.badge}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-indigo-700">
                  {tool.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-emerald-700">
                  {tool.gujaratiHint}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {tool.description}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-1 text-sm font-bold text-indigo-600">
                <span>Open Tool</span>
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust & Features */}
      <section className="grid gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-3 sm:p-8">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
          <div>
            <h3 className="font-bold text-slate-900">100% Document Privacy</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              All image & PDF processing runs inside your own browser. We never upload or
              store your Aadhar, marksheets, or photos.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Zap className="mt-0.5 h-6 w-6 shrink-0 text-indigo-600" />
          <div>
            <h3 className="font-bold text-slate-900">Exact KB Precision</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Smart compression hits strict portal limits like OJAS 15KB or SSC 20–50KB
              in seconds without blurry output.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
          <div>
            <h3 className="font-bold text-slate-900">Works on Mobile & PC</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Installable as an Android/Desktop PWA app. Fill forms smoothly from your
              phone anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Official Exam Size Reference Table (High SEO Value) */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-extrabold text-slate-900">
          Official Exam Photo & Signature Size Chart (2026)
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Quick reference for pixel dimensions and KB limits required on major Indian
          exam and government portals. Click any exam to resize in 1 click.
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 pr-4">Exam / Portal</th>
                <th className="py-3 pr-4">Type</th>
                <th className="py-3 pr-4">Dimensions</th>
                <th className="py-3 pr-4">File Size</th>
                <th className="py-3">Quick Tool</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {EXAM_PRESETS.map((p) => (
                <tr key={p.slug} className="hover:bg-slate-50">
                  <td className="py-2.5 pr-4 font-semibold text-slate-900">{p.examName}</td>
                  <td className="py-2.5 pr-4 text-slate-600">{p.category}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs text-slate-700">
                    {p.widthPx} × {p.heightPx} px
                  </td>
                  <td className="py-2.5 pr-4 text-xs font-semibold text-emerald-700">
                    {p.minKb}–{p.maxKb} KB
                  </td>
                  <td className="py-2.5">
                    <Link
                      href={`/presets/${p.slug}`}
                      className="text-xs font-bold text-indigo-600 hover:underline"
                    >
                      Resize Now →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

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
    </div>
  );
}
