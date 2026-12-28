import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EXAM_PRESETS, getPresetBySlug } from "@/lib/presets";
import { PresetWorkspace } from "@/components/tools/PresetWorkspace";
import { SeoContentSection } from "@/components/SeoContentSection";

interface PresetPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return EXAM_PRESETS.map((preset) => ({ slug: preset.slug }));
}

export async function generateMetadata({ params }: PresetPageProps): Promise<Metadata> {
  const { slug } = await params;
  const preset = getPresetBySlug(slug);
  if (!preset) return {};
  return {
    title: preset.seoTitle,
    description: preset.seoDescription,
    alternates: { canonical: `/presets/${slug}` },
  };
}

export default async function ExamPresetPage({ params }: PresetPageProps) {
  const { slug } = await params;
  const preset = getPresetBySlug(slug);
  if (!preset) notFound();

  const relatedPresets = EXAM_PRESETS.filter((p) => p.slug !== preset.slug)
    .slice(0, 5)
    .map((p) => ({
      href: `/presets/${p.slug}`,
      label: `${p.shortName} (${p.targetKb}KB)`,
    }));

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <PresetWorkspace initialPreset={preset} />

      {preset.slug.startsWith("ojas-") && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-primary/30 bg-primary/5 px-4 py-3 text-xs">
          <span className="font-medium text-foreground">
            Need OJAS Photo, Signature, PDF &amp; Document tools together?
          </span>
          <Link
            href="/exams/ojas"
            className="font-semibold text-primary hover:underline"
          >
            Open OJAS Exam Hub →
          </Link>
        </div>
      )}

      <SeoContentSection
        toolId={preset.slug}
        breadcrumbTitle={
          preset.examName.endsWith("Resizer")
            ? preset.examName
            : `${preset.examName} Resizer`
        }
        title={`How to Resize ${preset.examName} (${preset.widthPx}×${preset.heightPx} px, ${preset.minKb}–${preset.maxKb} KB)`}
        steps={[
          `The ${preset.shortName} preset is already selected (${preset.widthPx}×${preset.heightPx} px, target ${preset.targetKb} KB; limit ${preset.minKb}–${preset.maxKb} KB).`,
          `Upload your ${preset.category.toLowerCase()} image (JPG, PNG, or WebP) — your browser automatically resizes and compresses it right away.`,
          `Optional: adjust the crop or open Advanced settings if needed, then click "Resize & Compress Now" to re-process.`,
          `Check the size status and click "Download JPG" to save it for your form.`,
        ]}
        faqs={[
          {
            question: `What is the required ${preset.examName} size in KB and pixels?`,
            answer: `${preset.notes} Our tool targets ${preset.targetKb} KB at ${preset.widthPx}×${preset.heightPx} px in JPG format.`,
          },
          {
            question: `Is my ${preset.category.toLowerCase()} uploaded to any server?`,
            answer:
              "No. Everything runs 100% locally in your browser using HTML5 Canvas, so your personal photo or signature never leaves your phone or computer.",
          },
          {
            question: "What if my original photo is from a phone camera (2MB–5MB)?",
            answer:
              "No problem! You can upload a high-resolution mobile photo directly and our binary-search compressor will shrink it cleanly to the exact KB limit.",
          },
        ]}
        relatedLinks={[
          ...relatedPresets,
          { href: "/tools/date-on-photo", label: "Date on Photo (DOP)" },
          { href: "/tools/pdf-merger", label: "PDF Merger" },
        ]}
      />
    </div>
  );
}
