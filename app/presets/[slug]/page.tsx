import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EXAM_PRESETS, getPresetBySlug, getPresetLimitLabel } from "@/lib/presets";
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
      <div className="mb-6 space-y-2">
        <span className="inline-block rounded-md bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary">
          {preset.category} Preset • {preset.widthPx}×{preset.heightPx} px
        </span>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {preset.examName.endsWith("Resizer") ? preset.examName : `${preset.examName} Resizer`}
        </h1>
        {preset.warning && (
          <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-800 dark:text-amber-300">
            {preset.warning}
          </div>
        )}
        <p className="text-sm text-muted-foreground">{preset.notes}</p>
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="rounded-md border border-border bg-muted/50 px-2.5 py-1 font-medium text-foreground">
            {getPresetLimitLabel(preset)}
          </span>
          <span className="rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 font-semibold text-primary">
            Our target size: {preset.targetKb} KB
          </span>
          {preset.lastChecked && (
            <span className="rounded-md border border-border bg-muted/40 px-2.5 py-1 text-muted-foreground">
              Last checked: {preset.lastChecked}
            </span>
          )}
          {preset.officialNoticeUrl && (
            <a
              href={preset.officialNoticeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-border bg-muted/40 px-2.5 py-1 font-medium text-primary underline-offset-2 hover:underline"
            >
              Official notice
            </a>
          )}
        </div>
      </div>

      <PhotoResizerTool initialPresetSlug={preset.slug} hidePresetBanner />

      <SeoContentSection
        breadcrumbTitle={
          preset.examName.endsWith("Resizer")
            ? preset.examName
            : `${preset.examName} Resizer`
        }
        title={`How to Resize ${preset.examName} (${preset.widthPx}×${preset.heightPx} px, ${preset.minKb}–${preset.maxKb} KB)`}
        steps={[
          `Upload your ${preset.category.toLowerCase()} image (JPG, PNG, or WebP) using the upload box above.`,
          `The ${preset.shortName} preset is already selected (${preset.widthPx}×${preset.heightPx} px, target ${preset.targetKb} KB; official limit ${preset.minKb}–${preset.maxKb} KB).`,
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
