import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EXAM_PRESETS, getPresetBySlug } from "@/lib/presets";
import { PhotoResizerTool } from "@/components/tools/PhotoResizerTool";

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

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6">
        <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800">
          {preset.category} Preset • {preset.widthPx}×{preset.heightPx} px • {preset.minKb}–
          {preset.maxKb} KB
        </span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {preset.examName} Resizer
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">{preset.notes}</p>
      </div>

      <PhotoResizerTool initialPresetSlug={preset.slug} />
    </div>
  );
}
