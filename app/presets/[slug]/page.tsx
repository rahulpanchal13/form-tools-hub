import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EXAM_PRESETS, getPresetBySlug } from "@/lib/presets";
import { PhotoResizerTool } from "@/components/tools/PhotoResizerTool";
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
      <div className="mb-6">
        <span className="inline-block rounded-md bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary">
          {preset.category} Preset • {preset.widthPx}×{preset.heightPx} px • {preset.minKb}–
          {preset.maxKb} KB
        </span>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {preset.examName} Resizer
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">{preset.notes}</p>
      </div>

      <PhotoResizerTool initialPresetSlug={preset.slug} />

      <SeoContentSection
        title={`How to Resize ${preset.examName} (${preset.widthPx}×${preset.heightPx} px, ${preset.minKb}–${preset.maxKb} KB)`}
        steps={[
          `Upload your ${preset.category.toLowerCase()} image (JPG, PNG, or WebP) using the upload box above.`,
          `The ${preset.shortName} preset is already selected (${preset.widthPx}×${preset.heightPx} px, max ${preset.targetKb} KB).`,
          `Click "Resize & Compress Now" — your browser will automatically resize and compress the file to fit within ${preset.minKb}–${preset.maxKb} KB.`,
          `Preview the exact dimensions and file size in KB, then click "Download JPG" to save it for your form.`,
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
